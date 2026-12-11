import {
  estadoDeUsuarioReloj,
  normalizarUsuariosReloj,
} from "@/features/biometrico/utils/usuarios-reloj.util";
import { UsuariosRelojService } from "@/features/biometrico/usuarios-reloj.service";
import type { UsuariosBiometricoRepository } from "@/features/biometrico/repositories";
import type { UsuarioRelojFila } from "@/features/biometrico/interfaces";

const persona = (nombreCompleto: string) => ({
  id: "per-1",
  nombreCompleto,
  tipo: "docente" as const,
});

const fila = (parcial: Partial<UsuarioRelojFila>): UsuarioRelojFila => ({
  relojSerie: "ZK-1",
  codigo: "1",
  nombre: "",
  privilegio: 0,
  habilitado: true,
  enReloj: true,
  vistoEn: "2026-12-01T10:00:00Z",
  persona: null,
  ...parcial,
});

describe("RF-022 V9: usuarios del reloj", () => {
  describe("normalizarUsuariosReloj", () => {
    it("descarta códigos vacíos, recorta longitudes y conserva el último repetido", () => {
      const r = normalizarUsuariosReloj([
        { codigo: "  ", nombre: "SIN CODIGO" },
        { codigo: " 10 ", nombre: "PRIMERO", privilegio: 3 },
        { codigo: "11", nombre: "X".repeat(150) },
        { codigo: "10", nombre: "SEGUNDO", habilitado: false },
        { codigo: "9".repeat(80) },
      ]);
      expect(r.map((u) => u.codigo)).toEqual(["11", "10", "9".repeat(50)]);
      expect(r[0].nombre).toHaveLength(100);
      expect(r[1]).toEqual({ codigo: "10", nombre: "SEGUNDO", privilegio: 0, habilitado: false });
    });
  });

  describe("estadoDeUsuarioReloj", () => {
    it("aplica el orden: fuera del reloj, deshabilitado, sin persona, no coincide, coincide", () => {
      expect(estadoDeUsuarioReloj(fila({ enReloj: false, habilitado: false }), null)).toBe(
        "fuera_del_reloj",
      );
      expect(estadoDeUsuarioReloj(fila({ habilitado: false }), null)).toBe("deshabilitado");
      expect(estadoDeUsuarioReloj(fila({}), null)).toBe("sin_persona");
      expect(estadoDeUsuarioReloj(fila({ persona: persona("A") }), 0.2)).toBe("no_coincide");
      expect(estadoDeUsuarioReloj(fila({ persona: persona("A") }), 0.5)).toBe("coincide");
      expect(estadoDeUsuarioReloj(fila({ persona: persona("A") }), null)).toBe("coincide");
    });
  });

  describe("UsuariosRelojService", () => {
    let repo: Record<string, jest.Mock>;
    let service: UsuariosRelojService;

    beforeEach(() => {
      repo = {
        guardarFoto: jest.fn().mockResolvedValue({ nuevos: 1, actualizados: 1, yaNoEstan: 2 }),
        listarConPersona: jest.fn().mockResolvedValue([]),
        hayFoto: jest.fn().mockResolvedValue(true),
        contarPersonasSinCodigo: jest.fn().mockResolvedValue(4),
        ultimaLectura: jest.fn().mockResolvedValue("2026-12-01T10:00:00Z"),
        personasConCodigoSinReloj: jest.fn().mockResolvedValue([]),
        personasSinCodigo: jest.fn().mockResolvedValue({ datos: [], total: 0 }),
      };
      service = new UsuariosRelojService(repo as unknown as UsuariosBiometricoRepository);
    });

    it("guarda la foto normalizada y responde los conteos", async () => {
      const r = await service.recibirFoto({
        relojSerie: " ZK-1 ",
        usuarios: [{ codigo: "10", nombre: "A" }, { codigo: "" }, { codigo: "11" }],
      });
      expect(repo.guardarFoto).toHaveBeenCalledWith("ZK-1", [
        { codigo: "10", nombre: "A", privilegio: 0, habilitado: true },
        { codigo: "11", nombre: "", privilegio: 0, habilitado: true },
      ]);
      expect(r).toEqual({ recibidos: 2, nuevos: 1, actualizados: 1, yaNoEstan: 2 });
    });

    it("una lista vacía no toca la base: no marca a nadie como ausente", async () => {
      const r = await service.recibirFoto({ relojSerie: "ZK-1", usuarios: [] });
      expect(repo.guardarFoto).not.toHaveBeenCalled();
      expect(r).toEqual({ recibidos: 0, nuevos: 0, actualizados: 0, yaNoEstan: 0 });
    });

    it("una lista solo con códigos vacíos tampoco marca a nadie", async () => {
      await service.recibirFoto({ relojSerie: "ZK-1", usuarios: [{ codigo: " " }] });
      expect(repo.guardarFoto).not.toHaveBeenCalled();
    });

    it("lista con estado, puntaje y paginación", async () => {
      repo.listarConPersona.mockResolvedValue([
        fila({ codigo: "1" }),
        fila({ codigo: "2", nombre: "MARIA LOPEZ", persona: persona("Rojas Díaz, Luis") }),
        fila({ codigo: "3", nombre: "LUIS ROJAS", persona: persona("Rojas Díaz, Luis") }),
      ]);
      const todos = await service.listar({});
      expect(todos.total).toBe(3);
      expect(todos.datos.map((d) => d.estado)).toEqual(["sin_persona", "no_coincide", "coincide"]);
      expect(todos.datos[1].puntajeNombre).toBe(0);
      expect(todos.datos[0].nombreReloj).toBeNull();

      const noCoincide = await service.listar({ estado: "no_coincide" });
      expect(noCoincide.datos.map((d) => d.codigo)).toEqual(["2"]);

      const pagina2 = await service.listar({ pagina: 2, limite: 2 });
      expect(pagina2.datos.map((d) => d.codigo)).toEqual(["3"]);
      expect(pagina2.totalPaginas).toBe(2);
    });

    it("«persona sin reloj» sale de las personas y no de la foto; sin foto no hay nada", async () => {
      repo.personasConCodigoSinReloj.mockResolvedValue([{ codigo: "77", persona: persona("A B") }]);
      const r = await service.listar({ estado: "persona_sin_reloj", relojSerie: "ZK-1" });
      expect(r.datos).toEqual([
        expect.objectContaining({ codigo: "77", estado: "persona_sin_reloj", nombreReloj: null }),
      ]);

      repo.hayFoto.mockResolvedValue(false);
      expect((await service.listar({ estado: "persona_sin_reloj" })).total).toBe(0);
    });

    it("el resumen cuenta cada estado una sola vez", async () => {
      repo.listarConPersona.mockResolvedValue([
        fila({ codigo: "1" }),
        fila({ codigo: "2", enReloj: false }),
        fila({ codigo: "3", habilitado: false }),
        fila({ codigo: "4", nombre: "X Y", persona: persona("Rojas, Luis") }),
        fila({ codigo: "5", nombre: "LUIS ROJAS", persona: persona("Rojas, Luis") }),
      ]);
      repo.personasConCodigoSinReloj.mockResolvedValue([{ codigo: "8", persona: persona("A") }]);
      expect(await service.resumen({})).toEqual({
        totalUsuarios: 5,
        coinciden: 1,
        sinPersona: 1,
        noCoinciden: 1,
        deshabilitados: 1,
        fueraDelReloj: 1,
        personasSinReloj: 1,
        personasSinCodigo: 4,
        ultimaLectura: "2026-12-01T10:00:00Z",
      });
    });

    it("personas sin código devuelve la página pedida", async () => {
      repo.personasSinCodigo.mockResolvedValue({
        datos: [{ personaId: "p", nombreCompleto: "A", documento: "1", tipo: "docente" }],
        total: 51,
      });
      const r = await service.personasSinCodigo({ busqueda: " luis ", pagina: 2 });
      expect(repo.personasSinCodigo).toHaveBeenCalledWith("luis", 2, 25);
      expect(r).toMatchObject({ total: 51, pagina: 2, limite: 25, totalPaginas: 3 });
    });
  });
});
