import { BadRequestException, ConflictException, ForbiddenException } from "@nestjs/common";
import { GUARDS_METADATA } from "@nestjs/common/constants";
import { Reflector } from "@nestjs/core";
import { rolesExigidos } from "../../helpers/roles-exigidos";
import { AsistenciaClaseController } from "@/features/asistencia-clase/asistencia-clase.controller";
import { AutorizacionesBimestreController } from "@/features/cierre-bimestre/autorizaciones.controller";
import { AutorizacionesBimestreService } from "@/features/cierre-bimestre/autorizaciones.service";
import {
  BIMESTRE_ABIERTO_KEY,
  BimestreAbierto,
  BimestreAbiertoGuard,
} from "@/features/cierre-bimestre/bimestre-abierto.guard";
import { ConductaController } from "@/features/conducta/controllers/conducta.controller";
import { MarcacionesController } from "@/features/marcaciones/controllers/marcaciones.controller";

const ID = "11111111-1111-4111-8111-111111111111";

describe("RF-005 V4: guardia de bimestre cerrado", () => {
  class Rutas {
    @BimestreAbierto({ desde: "fecha", hoySiFalta: true })
    porFecha() {}

    @BimestreAbierto({ desde: "inicio", hasta: "fin" })
    porRango() {}

    @BimestreAbierto({ entidad: "tarea", param: "id" })
    porEntidad() {}
  }

  const cierre = { exigirAbiertoEntre: jest.fn(), exigirAbiertoPara: jest.fn() };
  const guard = new BimestreAbiertoGuard(new Reflector(), cierre as never);
  const ejecutar = (metodo: keyof Rutas, request: object) =>
    guard.canActivate({
      getHandler: () => Rutas.prototype[metodo],
      switchToHttp: () => ({ getRequest: () => request }),
    } as never);

  beforeEach(() => jest.clearAllMocks());

  it("revisa la fecha enviada", async () => {
    await ejecutar("porFecha", { body: { fecha: "2027-04-10" } });
    expect(cierre.exigirAbiertoEntre).toHaveBeenCalledWith("2027-04-10", "2027-04-10");
  });

  it("sin fecha revisa el día de hoy cuando la operación es de hoy", async () => {
    await ejecutar("porFecha", { body: {} });
    expect(cierre.exigirAbiertoEntre).toHaveBeenCalledTimes(1);
  });

  it("revisa el rango completo y deja a la validación un cuerpo sin fechas", async () => {
    await ejecutar("porRango", { body: { inicio: "2027-04-01", fin: "2027-04-30" } });
    expect(cierre.exigirAbiertoEntre).toHaveBeenCalledWith("2027-04-01", "2027-04-30");
    cierre.exigirAbiertoEntre.mockClear();
    await ejecutar("porRango", { body: { inicio: "mañana" } });
    expect(cierre.exigirAbiertoEntre).not.toHaveBeenCalled();
  });

  it("revisa el dato indicado en la ruta y rechaza si está bloqueado", async () => {
    await ejecutar("porEntidad", { params: { id: ID } });
    expect(cierre.exigirAbiertoPara).toHaveBeenCalledWith("tarea", ID);
    cierre.exigirAbiertoPara.mockRejectedValueOnce(new ForbiddenException());
    await expect(ejecutar("porEntidad", { params: { id: ID } })).rejects.toThrow(
      ForbiddenException,
    );
  });

  it.each([
    [MarcacionesController, "registrarManual"],
    [MarcacionesController, "justificar"],
    [AsistenciaClaseController, "justificarFalta"],
    [ConductaController, "registrarIncidencia"],
    [ConductaController, "anularIncidencia"],
  ])("protege %p.%s", (controlador, metodo) => {
    const manejador = (controlador.prototype as unknown as Record<string, object>)[metodo];
    expect(Reflect.getMetadata(BIMESTRE_ABIERTO_KEY, manejador)).toBeDefined();
    expect(Reflect.getMetadata(GUARDS_METADATA, manejador)).toContain(BimestreAbiertoGuard);
  });
});

describe("RF-005 V4: autorización del Director", () => {
  const repository = {
    bimestresCerrados: jest.fn().mockResolvedValue([]),
    historial: jest.fn().mockResolvedValue([]),
    estadoDePeriodo: jest.fn().mockResolvedValue("cerrado"),
    estadoDeAnioDePeriodo: jest.fn().mockResolvedValue("en_curso"),
    crear: jest.fn().mockResolvedValue(ID),
    revocar: jest.fn().mockResolvedValue(true),
  };
  const audit = { log: jest.fn() };
  const servicio = new AutorizacionesBimestreService(repository as never, audit as never);
  const dto = { periodoId: ID, motivo: "Corregir marcaciones", vigenteHasta: "2999-01-01" };

  beforeEach(() => jest.clearAllMocks());

  it("solo el Director otorga o retira", () => {
    const proto = AutorizacionesBimestreController.prototype as unknown as Record<string, object>;
    expect(rolesExigidos(proto.autorizar)).toEqual(["Director"]);
    expect(rolesExigidos(proto.revocar)).toEqual(["Director"]);
  });

  it("otorga con motivo y plazo, y lo deja en la bitácora", async () => {
    await servicio.autorizar(dto, "director", "1.1.1.1");
    expect(repository.crear).toHaveBeenCalledWith({ ...dto, otorgadaPorId: "director" });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ usuarioId: "director", tabla: "autorizaciones_bimestre" }),
    );
  });

  it("rechaza un plazo pasado", async () => {
    await expect(
      servicio.autorizar({ ...dto, vigenteHasta: "2000-01-01" }, "director"),
    ).rejects.toThrow(BadRequestException);
  });

  it("rechaza un bimestre que no está cerrado", async () => {
    repository.estadoDePeriodo.mockResolvedValueOnce("en_curso");
    await expect(servicio.autorizar(dto, "director")).rejects.toThrow(BadRequestException);
  });

  it("rechaza autorizar un bimestre de un año cerrado", async () => {
    repository.estadoDeAnioDePeriodo.mockResolvedValueOnce("cerrado");
    await expect(servicio.autorizar(dto, "director")).rejects.toThrow(BadRequestException);
    expect(repository.crear).not.toHaveBeenCalled();
  });

  it("permite autorizar en un año reabierto", async () => {
    repository.estadoDeAnioDePeriodo.mockResolvedValueOnce("reabierto");
    await servicio.autorizar(dto, "director");
    expect(repository.crear).toHaveBeenCalled();
  });

  it("no duplica una autorización vigente", async () => {
    repository.historial.mockResolvedValueOnce([{ periodoId: ID, vigente: true }]);
    await expect(servicio.autorizar(dto, "director")).rejects.toThrow(ConflictException);
    expect(repository.crear).not.toHaveBeenCalled();
  });
});
