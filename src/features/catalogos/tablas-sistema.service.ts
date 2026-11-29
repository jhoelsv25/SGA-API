import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { RolMenusService } from "../../common/services/rol-menus.service";
import { fechaHoyLima } from "../../common/utils/fecha-lima.util";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { CatalogosService, type ValorDeLista } from "./catalogos.service";
import {
  MENSAJES_TABLAS,
  rutaDeTabla,
  TABLAS_SISTEMA,
  VARIABLE_ROLES_TABLAS,
  type DefinicionTabla,
} from "./constants";
import type { ActualizarValorDto, CrearValorDto } from "./dto";
import { CatalogosRepository, type DatosValor } from "./repositories";
import { codigoDesdeNombre, estaDisponible, nombreComparable } from "./utils";

/** Administración de las tablas del sistema (RF-026, HU1). Nada se borra: se da de baja. */
@Injectable()
export class TablasSistemaService {
  constructor(
    private readonly repository: CatalogosRepository,
    private readonly catalogos: CatalogosService,
    private readonly rolMenus: RolMenusService,
    private readonly auditService: AuditService,
  ) {}

  async consultar(slug: string, usuario: AuthenticatedUser) {
    const tabla = await this.tablaDe(slug, usuario);
    const [valores, puedeEditar] = await Promise.all([
      this.catalogos.valores(tabla.clave),
      this.puedeEditar(usuario),
    ]);
    return {
      clave: tabla.clave,
      nombre: tabla.nombre,
      nota: tabla.nota ?? null,
      admiteNuevos: tabla.admiteNuevos,
      conSuspension: Boolean(tabla.conSuspension),
      puedeEditar,
      valores,
    };
  }

  async crear(slug: string, dto: CrearValorDto, usuario: AuthenticatedUser, ip?: string) {
    const tabla = await this.tablaEditable(slug, usuario);
    if (!tabla.admiteNuevos) throw new ConflictException(MENSAJES_TABLAS.TABLA_CERRADA);
    const valores = await this.catalogos.valores(tabla.clave);
    const datos: DatosValor = {
      nombre: dto.nombre,
      orden: dto.orden ?? Math.max(0, ...valores.map((v) => v.orden)) + 1,
      vigenteDesde: dto.vigenteDesde ?? null,
      vigenteHasta: dto.vigenteHasta ?? null,
      activo: dto.activo ?? true,
      suspendeClases: tabla.conSuspension ? (dto.suspendeClases ?? false) : null,
    };
    this.validar(datos, valores);
    const codigo = codigoDesdeNombre(
      datos.nombre,
      valores.map((v) => v.codigo),
    );
    const id = await this.repository.insertar(tabla, codigo, datos);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "crear",
      tabla: nombreFisico(tabla),
      registroId: id,
      valorAnterior: null,
      valorNuevo: { lista: tabla.clave, codigo, ...datos },
      direccionIp: ip,
    });
    return { mensaje: MENSAJES_TABLAS.CREADO, valor: await this.valor(tabla, id) };
  }

  async actualizar(
    slug: string,
    id: string,
    dto: ActualizarValorDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ) {
    const tabla = await this.tablaEditable(slug, usuario);
    const valores = await this.catalogos.valores(tabla.clave);
    const actual = valores.find((v) => v.id === id);
    if (!actual) throw new NotFoundException(MENSAJES_TABLAS.VALOR_NO_ENCONTRADO);
    const datos: DatosValor = {
      nombre: dto.nombre ?? actual.nombre,
      orden: dto.orden ?? actual.orden,
      // `null` borra la fecha; si no se envía, se conserva
      vigenteDesde: dto.vigenteDesde === undefined ? actual.vigenteDesde : dto.vigenteDesde,
      vigenteHasta: dto.vigenteHasta === undefined ? actual.vigenteHasta : dto.vigenteHasta,
      activo: dto.activo ?? actual.activo,
      suspendeClases: tabla.conSuspension ? (dto.suspendeClases ?? actual.suspendeClases) : null,
    };
    const otros = valores.filter((v) => v.id !== id);
    this.validar(datos, otros);
    if (
      actual.disponible &&
      !estaDisponible(datos, fechaHoyLima()) &&
      !otros.some((v) => v.disponible)
    ) {
      throw new ConflictException(MENSAJES_TABLAS.ULTIMA_OPCION);
    }
    await this.repository.actualizar(tabla, id, datos);
    const { disponible: _, id: __, codigo, ...anterior } = actual;
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "actualizar",
      tabla: nombreFisico(tabla),
      registroId: id,
      valorAnterior: { lista: tabla.clave, codigo, ...anterior },
      valorNuevo: { lista: tabla.clave, codigo, ...datos },
      direccionIp: ip,
    });
    return { mensaje: MENSAJES_TABLAS.ACTUALIZADO, valor: await this.valor(tabla, id) };
  }

  private validar(datos: DatosValor, otros: ValorDeLista[]): void {
    if (datos.vigenteDesde && datos.vigenteHasta && datos.vigenteHasta < datos.vigenteDesde) {
      throw new BadRequestException(MENSAJES_TABLAS.VIGENCIA_INVERTIDA);
    }
    const buscado = nombreComparable(datos.nombre);
    if (otros.some((v) => nombreComparable(v.nombre) === buscado)) {
      throw new ConflictException(MENSAJES_TABLAS.NOMBRE_REPETIDO);
    }
  }

  private async valor(tabla: DefinicionTabla, id: string) {
    return (await this.catalogos.valores(tabla.clave)).find((v) => v.id === id);
  }

  /** La tabla de la ruta, solo si el rol tiene su opción de menú. */
  private async tablaDe(slug: string, usuario: AuthenticatedUser): Promise<DefinicionTabla> {
    const tabla = TABLAS_SISTEMA.find((t) => t.slug === slug);
    if (!tabla) throw new NotFoundException(MENSAJES_TABLAS.TABLA_NO_ENCONTRADA);
    const permitido =
      usuario.role === "Administrador" ||
      (await this.rolMenus.tieneMenu(usuario.roleId, rutaDeTabla(slug)));
    if (!permitido) throw new ForbiddenException(MENSAJES_TABLAS.SIN_OPCION);
    return tabla;
  }

  private async tablaEditable(slug: string, usuario: AuthenticatedUser) {
    const tabla = await this.tablaDe(slug, usuario);
    if (!(await this.puedeEditar(usuario))) {
      throw new ForbiddenException(MENSAJES_TABLAS.SIN_PERMISO);
    }
    return tabla;
  }

  private async puedeEditar(usuario: AuthenticatedUser): Promise<boolean> {
    const roles = await this.repository.rolesQueAdministran(VARIABLE_ROLES_TABLAS);
    return roles.includes(usuario.role);
  }
}

const nombreFisico = (tabla: DefinicionTabla) =>
  tabla.almacen === "sesion" ? "catalogo_sesion_opciones" : "valores_catalogo";
