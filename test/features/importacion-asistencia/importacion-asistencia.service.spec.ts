import { BadRequestException, ConflictException, ForbiddenException } from "@nestjs/common";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";
import type {
  DatosImportacion,
  FilaImportacion,
} from "@/features/importacion-asistencia/interfaces/importacion-asistencia.interfaces";
import { ImportacionAsistenciaService } from "@/features/importacion-asistencia/services/importacion-asistencia.service";

const usuario = { id: "u1", role: "Director" } as unknown as AuthenticatedUser;

const datos = (): DatosImportacion => ({
  empleados: [
    // 1 de octubre (jueves) y 2 (viernes): llega 1 min tarde y a tiempo
    {
      codigo: "10",
      nombre: "ANA",
      departamento: "",
      marcas: { "2026-10-01": ["08:06", "15:00"], "2026-10-02": ["08:00", "15:00"] },
    },
    { codigo: "SINNOMBRE", nombre: "", departamento: "", marcas: { "2026-10-01": ["08:00"] } },
  ],
  advertencias: [],
  vinculos: {},
  correcciones: {},
});

const fila = (estado: FilaImportacion["estado"] = "borrador", d = datos()): FilaImportacion => ({
  id: "imp1",
  codigo: "ASIST-2026-10-001",
  periodoDesde: "2026-10-01",
  periodoHasta: "2026-10-31",
  estado,
  nombreArchivo: "a.xls",
  archivoUrl: null,
  hoja: "Attendance Record",
  datos: d,
  creadaPorId: "u1",
  creadaEn: "",
  confirmadaEn: null,
  cerradaEn: null,
});

function crear(opciones: { delMes?: FilaImportacion[]; roles?: string } = {}) {
  const repository = {
    buscar: jest.fn().mockResolvedValue(fila()),
    delMes: jest.fn().mockResolvedValue(opciones.delMes ?? []),
    turnosDelPersonal: jest.fn().mockResolvedValue([]),
    clasesDe: jest.fn().mockResolvedValue(
      new Map([
        ["p1|2026-10-01", [{ horaInicio: "08:05", horaFin: "13:00" }]],
        ["p1|2026-10-02", [{ horaInicio: "08:00", horaFin: "13:00" }]],
      ]),
    ),
    marcacionesSinImportacion: jest.fn().mockResolvedValue(0),
    confirmar: jest
      .fn()
      .mockImplementation((p: { nuevas: unknown[] }) => Promise.resolve(p.nuevas.length)),
    cerrar: jest.fn(),
    guardarDatos: jest.fn(),
  };
  const marcaciones = {
    findPersonaParaMarcar: jest.fn().mockResolvedValue({
      nombreCompleto: "Ana Pérez",
      tipoPersona: "docentes",
      vigente: true,
    }),
  };
  const crudas = {
    buscarPersonaId: jest
      .fn()
      .mockImplementation((c: string) => Promise.resolve(c === "10" ? "p1" : null)),
  };
  const calendario = {
    fechasSinClases: jest.fn().mockResolvedValue(new Set<string>()),
    fechasSinTrabajoPersonal: jest.fn().mockResolvedValue(new Set<string>()),
  };
  const variables = {
    getValor: jest
      .fn()
      .mockImplementation((codigo: string, def: string) =>
        Promise.resolve(
          codigo === "asistencia.roles_cerrar_mes" ? (opciones.roles ?? "Director") : def,
        ),
      ),
  };
  const audit = { log: jest.fn() };
  const servicio = new ImportacionAsistenciaService(
    repository as never,
    marcaciones as never,
    crudas as never,
    calendario as never,
    variables as never,
    {} as never,
    audit as never,
  );
  return { servicio, repository, audit, calendario, crudas };
}

describe("RF-022 V10: vista previa de la importación", () => {
  it("reconoce el código, mide la tardanza desde su primera clase y deja sin vincular al que no se reconoce", async () => {
    const { servicio } = crear();
    const detalle = await servicio.detalle("imp1");
    const ana = detalle.empleados[0];
    expect(ana.persona?.nombre).toBe("Ana Pérez");
    expect(ana.dias.find((d) => d.fecha === "2026-10-01")).toMatchObject({
      estado: "tardanza",
      minutosTardanza: 1,
    });
    expect(detalle.resumen).toMatchObject({
      empleados: 2,
      vinculados: 1,
      sinVincular: 1,
      conTardanza: 1,
    });
  });

  it("reconoce al volver a abrir un código que se asignó a una persona después de subir el archivo", async () => {
    const { servicio, repository, crudas } = crear();
    expect((await servicio.detalle("imp1")).resumen.sinVincular).toBe(1);
    crudas.buscarPersonaId.mockImplementation((c: string) =>
      Promise.resolve(c === "10" || c === "SINNOMBRE" ? "p1" : null),
    );
    const detalle = await servicio.detalle("imp1");
    expect(detalle.resumen.sinVincular).toBe(0);
    expect(repository.guardarDatos).toHaveBeenCalled();
  });

  it("08:06 con clase a las 08:00 es 1 minuto tarde y suma un día de tardanza", async () => {
    const { servicio, repository } = crear();
    repository.clasesDe.mockResolvedValue(
      new Map([["p1|2026-10-01", [{ horaInicio: "08:00", horaFin: "13:00" }]]]),
    );
    const ana = (await servicio.detalle("imp1")).empleados[0];
    expect(ana.dias.find((d) => d.fecha === "2026-10-01")).toMatchObject({
      estado: "tardanza",
      minutosTardanza: 6,
    });
    expect(ana.totales).toMatchObject({
      tardanzas: 1,
      minutosTotales: 6,
      diasDescuento: 0,
      minutosSueltas: 6,
    });
  });
});

describe("RF-022 V10: confirmar y cerrar", () => {
  it("no confirma mientras haya empleados con marcas sin vincular", async () => {
    const { servicio } = crear();
    await expect(servicio.confirmar("imp1", {}, usuario)).rejects.toThrow(BadRequestException);
  });

  it("pide confirmar el reemplazo si el mes ya tenía una importación confirmada", async () => {
    const { servicio, repository } = crear({
      delMes: [{ ...fila("confirmada"), id: "vieja", codigo: "ASIST-2026-10-000" }],
    });
    repository.buscar.mockResolvedValue(
      fila("borrador", { ...datos(), vinculos: { SINNOMBRE: null } }),
    );
    await expect(servicio.confirmar("imp1", {}, usuario)).rejects.toThrow(ConflictException);
    await expect(servicio.confirmar("imp1", { reemplazar: true }, usuario)).resolves.toMatchObject({
      marcaciones: 4,
    });
    expect(repository.confirmar).toHaveBeenCalledWith(
      expect.objectContaining({ reemplazadaId: "vieja" }),
    );
  });

  it("un mes cerrado no admite confirmar", async () => {
    const { servicio, repository } = crear({ delMes: [{ ...fila("cerrada"), id: "otra" }] });
    repository.buscar.mockResolvedValue(
      fila("borrador", { ...datos(), vinculos: { SINNOMBRE: null } }),
    );
    await expect(servicio.confirmar("imp1", {}, usuario)).rejects.toThrow("cerrada");
  });

  it("solo el rol de la variable cierra el mes, y no desde una suplantación", async () => {
    const { servicio, repository } = crear({ roles: "Director" });
    repository.buscar.mockResolvedValue(fila("confirmada"));
    await expect(servicio.cerrar("imp1", { ...usuario, role: "Docente" })).rejects.toThrow(
      ForbiddenException,
    );
    await expect(
      servicio.cerrar("imp1", {
        ...usuario,
        impersonatedBy: { id: "x" },
      } as unknown as AuthenticatedUser),
    ).rejects.toThrow(ForbiddenException);
    await servicio.cerrar("imp1", usuario);
    expect(repository.cerrar).toHaveBeenCalledWith("imp1", "u1");
  });
});

describe("RF-022 V10: ignorar los códigos sin vincular", () => {
  it("los deja ignorados y permite confirmar", async () => {
    const { servicio, repository } = crear();
    const detalle = await servicio.ignorarSinVincular("imp1", usuario);
    expect(detalle.resumen).toMatchObject({ sinVincular: 0, ignorados: 1, vinculados: 1 });
    expect(repository.guardarDatos).toHaveBeenCalledWith(
      "imp1",
      expect.objectContaining({ vinculos: { SINNOMBRE: null } }),
    );
  });
});

describe("RF-022 V10: días sin clases", () => {
  it("un feriado no genera tardanza al docente aunque su horario semanal tenga clases", async () => {
    const { servicio, calendario } = crear();
    // El horario semanal sí tiene clase ese día (08:05), pero el calendario dice que no hay clases
    calendario.fechasSinClases.mockResolvedValue(new Set(["2026-10-01"]));
    const ana = (await servicio.detalle("imp1")).empleados[0];
    expect(ana.dias.find((d) => d.fecha === "2026-10-01")).toMatchObject({
      estado: "sin_referencia",
      minutosTardanza: 0,
      noLaborable: true,
    });
    expect(ana.totales.tardanzas).toBe(0);
  });
});
