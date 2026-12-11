import { Injectable } from "@nestjs/common";
import type {
  ListarPersonasSinCodigoQueryDto,
  ListarUsuariosRelojQueryDto,
  PersonasSinCodigoPaginadasResponseDto,
  ResumenUsuariosRelojQueryDto,
  ResumenUsuariosRelojResponseDto,
  SincronizarUsuariosRelojDto,
  SincronizarUsuariosRelojResponseDto,
  UsuarioRelojResponseDto,
  UsuariosRelojPaginadosResponseDto,
} from "./dto";
import type { UsuarioRelojFila } from "./interfaces";
import { UsuariosBiometricoRepository } from "./repositories";
import { estadoDeUsuarioReloj, normalizarUsuariosReloj, puntajeDeUsuarioReloj } from "./utils";

const LIMITE_POR_DEFECTO = 25;

const paginar = <T>(todos: T[], pagina: number, limite: number) => ({
  datos: todos.slice((pagina - 1) * limite, pagina * limite),
  total: todos.length,
  pagina,
  limite,
  totalPaginas: Math.max(1, Math.ceil(todos.length / limite)),
});

/** Usuarios del reloj (solo lectura: nunca se escribe en el reloj) cruzados con las personas del SGA. */
@Injectable()
export class UsuariosRelojService {
  constructor(private readonly repository: UsuariosBiometricoRepository) {}

  /** Recibe la foto completa del reloj. Una lista vacía significa que el programa no pudo leerlo: no marca a nadie. */
  async recibirFoto(
    dto: SincronizarUsuariosRelojDto,
  ): Promise<SincronizarUsuariosRelojResponseDto> {
    const relojSerie = dto.relojSerie.trim().slice(0, 100);
    const usuarios = normalizarUsuariosReloj(dto.usuarios);
    if (usuarios.length === 0) {
      return { recibidos: 0, nuevos: 0, actualizados: 0, yaNoEstan: 0 };
    }
    const resultado = await this.repository.guardarFoto(relojSerie, usuarios);
    return { recibidos: usuarios.length, ...resultado };
  }

  private armar(fila: UsuarioRelojFila): UsuarioRelojResponseDto {
    const puntajeNombre = puntajeDeUsuarioReloj(fila);
    return {
      relojSerie: fila.relojSerie,
      codigo: fila.codigo,
      nombreReloj: fila.nombre === "" ? null : fila.nombre,
      privilegio: fila.privilegio,
      habilitado: fila.habilitado,
      enReloj: fila.enReloj,
      vistoEn: fila.vistoEn,
      persona: fila.persona,
      puntajeNombre,
      estado: estadoDeUsuarioReloj(fila, puntajeNombre),
    };
  }

  async listar(q: ListarUsuariosRelojQueryDto): Promise<UsuariosRelojPaginadosResponseDto> {
    const pagina = q.pagina ?? 1;
    const limite = q.limite ?? LIMITE_POR_DEFECTO;
    const relojSerie = q.relojSerie?.trim() || undefined;
    const busqueda = q.busqueda?.trim() || undefined;
    const estado = q.estado ?? "todos";

    if (estado === "persona_sin_reloj") {
      if (!(await this.repository.hayFoto(relojSerie))) return paginar([], pagina, limite);
      const personas = await this.repository.personasConCodigoSinReloj(relojSerie, busqueda);
      return paginar(
        personas.map<UsuarioRelojResponseDto>((p) => ({
          relojSerie: relojSerie ?? null,
          codigo: p.codigo,
          nombreReloj: null,
          privilegio: 0,
          habilitado: true,
          enReloj: false,
          vistoEn: null,
          persona: p.persona,
          puntajeNombre: null,
          estado: "persona_sin_reloj",
        })),
        pagina,
        limite,
      );
    }

    const filas = (await this.repository.listarConPersona({ relojSerie, busqueda })).map((f) =>
      this.armar(f),
    );
    return paginar(
      estado === "todos" ? filas : filas.filter((f) => f.estado === estado),
      pagina,
      limite,
    );
  }

  async resumen(q: ResumenUsuariosRelojQueryDto): Promise<ResumenUsuariosRelojResponseDto> {
    const relojSerie = q.relojSerie?.trim() || undefined;
    const [filas, hayFoto, personasSinCodigo, ultimaLectura] = await Promise.all([
      this.repository.listarConPersona({ relojSerie }),
      this.repository.hayFoto(relojSerie),
      this.repository.contarPersonasSinCodigo(),
      this.repository.ultimaLectura(),
    ]);
    const cuenta = {
      coincide: 0,
      sin_persona: 0,
      no_coincide: 0,
      deshabilitado: 0,
      fuera_del_reloj: 0,
    };
    for (const f of filas) cuenta[this.armar(f).estado as keyof typeof cuenta]++;
    const personasSinReloj = hayFoto
      ? (await this.repository.personasConCodigoSinReloj(relojSerie)).length
      : 0;
    return {
      totalUsuarios: filas.length,
      coinciden: cuenta.coincide,
      sinPersona: cuenta.sin_persona,
      noCoinciden: cuenta.no_coincide,
      deshabilitados: cuenta.deshabilitado,
      fueraDelReloj: cuenta.fuera_del_reloj,
      personasSinReloj,
      personasSinCodigo,
      ultimaLectura,
    };
  }

  async personasSinCodigo(
    q: ListarPersonasSinCodigoQueryDto,
  ): Promise<PersonasSinCodigoPaginadasResponseDto> {
    const pagina = q.pagina ?? 1;
    const limite = q.limite ?? LIMITE_POR_DEFECTO;
    const { datos, total } = await this.repository.personasSinCodigo(
      q.busqueda?.trim() || undefined,
      pagina,
      limite,
    );
    return { datos, total, pagina, limite, totalPaginas: Math.max(1, Math.ceil(total / limite)) };
  }
}
