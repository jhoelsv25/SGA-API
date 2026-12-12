import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { IS_PUBLIC_KEY, ROLES_KEY } from "@/common/decorators";
import { RequierePermiso } from "@/common/permisos/permiso.decorator";
import { AvisosPortalController } from "@/features/institucion/avisos-portal.controller";
import type { AuditService } from "@/common/services/audit.service";
import { AvisosPortalService } from "@/features/institucion/avisos-portal.service";
import { GuardarAvisoPortalDto } from "@/features/institucion/dto/guardar-aviso-portal.dto";
import { AvisosPortalRepository } from "@/features/institucion/repositories/avisos-portal.repository";

const datos: GuardarAvisoPortalDto = {
  etiqueta: "Aviso importante",
  titulo: "Cierre escolar",
  mensaje: "Revisa tus pendientes en la intranet.",
  puntos: [" Revisar libretas ", "  "],
  mostrarContacto: false,
  accionTexto: "Ingresar",
  accionUrl: "/login",
  desde: "2026-12-11",
  hasta: "2026-12-11",
  activo: true,
};

function preparar() {
  const aviso = { ...datos, id: "aviso-1" };
  const repo = {
    vigente: jest.fn().mockResolvedValue(aviso),
    crear: jest.fn().mockResolvedValue(aviso),
    actualizar: jest.fn().mockResolvedValue({ anterior: aviso, aviso }),
  };
  const log = jest.fn().mockResolvedValue(undefined);
  const servicio = new AvisosPortalService(
    repo as unknown as AvisosPortalRepository,
    { log } as unknown as AuditService,
  );
  return { repo, log, servicio, aviso };
}

describe("Avisos del portal público", () => {
  afterEach(() => jest.useRealTimers());

  it("solo permite la consulta pública del aviso vigente", () => {
    const controlador = AvisosPortalController.prototype;
    expect(Reflect.getMetadata(IS_PUBLIC_KEY, controlador.vigente)).toBe(true);
    for (const metodo of [controlador.listar, controlador.crear, controlador.actualizar]) {
      expect(Reflect.getMetadata(IS_PUBLIC_KEY, metodo)).toBeUndefined();
      expect(Reflect.getMetadata(ROLES_KEY, metodo)).toEqual(
        new RequierePermiso("permiso.institucion.avisos_portal"),
      );
    }
  });

  it("CP-RF027-01 guarda y audita el aviso con las fechas y los puntos", async () => {
    const { repo, log, servicio, aviso } = preparar();
    await expect(servicio.guardar(datos, "director")).resolves.toEqual(aviso);
    expect(repo.crear).toHaveBeenCalledWith(
      expect.objectContaining({
        puntos: ["Revisar libretas"],
        desde: datos.desde,
        hasta: datos.hasta,
      }),
    );
    expect(log).toHaveBeenCalledWith(
      expect.objectContaining({ accion: "crear", registroId: "aviso-1", usuarioId: "director" }),
    );
  });

  it.each(["javascript:alert(1)", "//otro.ejemplo/login", "/\\otro.ejemplo", "https:otro.ejemplo"])(
    "CP-RF027-02 rechaza el enlace %s",
    async (accionUrl) => {
      const { servicio, repo } = preparar();
      await expect(servicio.guardar({ ...datos, accionUrl }, "director")).rejects.toThrow(
        "enlace del botón",
      );
      expect(repo.crear).not.toHaveBeenCalled();
    },
  );

  it("CP-RF027-02 valida el orden de las fechas, la acción completa y las imágenes disponibles", async () => {
    const { servicio } = preparar();
    await expect(servicio.guardar({ ...datos, hasta: "2026-12-10" }, "director")).rejects.toThrow(
      "fecha de fin",
    );
    await expect(servicio.guardar({ ...datos, accionUrl: null }, "director")).rejects.toThrow(
      "texto y el enlace",
    );
    const dto = plainToInstance(GuardarAvisoPortalDto, {
      ...datos,
      imagen: "https://externa.test/logo.png",
    });
    expect((await validate(dto)).map((error) => error.property)).toEqual(["imagen"]);
  });

  it("CP-RF027-03 consulta la fecha de Lima y no la fecha UTC", async () => {
    jest.useFakeTimers().setSystemTime(new Date("2026-12-12T01:00:00.000Z"));
    const { servicio, repo } = preparar();
    await servicio.vigente();
    expect(repo.vigente).toHaveBeenCalledWith("2026-12-11");
  });

  it("CP-RF027-03 consulta solo avisos activos en el rango y toma uno con orden estable", async () => {
    const query = jest.fn((_consulta: { text: string }, _params: unknown[]) =>
      Promise.resolve({ rows: [] }),
    );
    const repo = new AvisosPortalRepository(drizzle({ client: { query } as unknown as Pool }));
    await expect(repo.vigente("2026-12-11")).resolves.toBeNull();

    const [consulta, params] = query.mock.calls[0];
    expect(consulta.text).toContain('"avisos_portal"."activo" =');
    expect(consulta.text).toContain('"avisos_portal"."desde" <=');
    expect(consulta.text).toContain('"avisos_portal"."hasta" >=');
    expect(consulta.text).toContain('order by "avisos_portal"."desde" desc');
    expect(params).toEqual([true, "2026-12-11", "2026-12-11", 1]);
  });

  it("CP-RF027-04 desactiva un aviso y conserva el registro de auditoría", async () => {
    const { servicio, repo, log } = preparar();
    await servicio.guardar({ ...datos, activo: false }, "director", undefined, "aviso-1");
    expect(repo.actualizar).toHaveBeenCalledWith(
      "aviso-1",
      expect.objectContaining({ activo: false }),
    );
    expect(log).toHaveBeenCalledWith(
      expect.objectContaining({ accion: "actualizar", registroId: "aviso-1" }),
    );
  });
});
