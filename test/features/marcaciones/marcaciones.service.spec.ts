import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { hashSha256 } from "@/common/utils";
import { AniosAcademicosService } from "@/features/anio-escolar/anios.service";
import { CalendarioService } from "@/features/calendario/calendario.service";
import { EquiposService } from "@/features/equipos/equipos.service";
import { NotificacionesService } from "@/features/notificaciones/notificaciones.service";
import {
  MarcacionesRepository,
  MarcacionesService,
  type MarcacionResponseDto,
  type PersonaParaMarcar,
} from "@/features/marcaciones";
import { TurnosRepository } from "@/features/turnos/repositories/turnos.repository";
import { VariablesSistemaService } from "@/features/variables-sistema/variables-sistema.service";

type Mocks<T> = { [K in keyof T]?: jest.Mock };

const HOY = "2027-05-12"; // miércoles

const turnoEstudiantes = {
  id: "turno-est",
  aplicaA: "estudiantes",
  horaEntrada: "07:45:00",
  horaSalida: "13:15:00",
  ventanaEntradaInicio: "06:30:00",
  ventanaEntradaFin: "09:30:00",
  ventanaSalidaInicio: "12:30:00",
  ventanaSalidaFin: "15:00:00",
  toleranciaMin: 10,
  diasLaborables: "1,2,3,4,5",
  activo: true,
};
const turnoDocentes = {
  ...turnoEstudiantes,
  id: "turno-doc",
  aplicaA: "docentes",
  horaEntrada: "07:30:00",
  horaSalida: "14:00:00",
  ventanaSalidaInicio: "12:00:00",
};

const estudiante: PersonaParaMarcar = {
  personaId: "per-est",
  nombres: "Ana",
  nombreCompleto: "Pérez, Ana",
  fotoUrl: null,
  tipoPersona: "estudiantes",
  estudianteId: "est-1",
  vigente: true,
};
const docente: PersonaParaMarcar = {
  personaId: "per-doc",
  nombres: "Luis",
  nombreCompleto: "Rojas, Luis",
  fotoUrl: null,
  tipoPersona: "docentes",
  estudianteId: null,
  vigente: true,
};

function marcacion(parcial: Partial<MarcacionResponseDto> = {}): MarcacionResponseDto {
  return {
    id: "mar-1",
    personaId: "per-est",
    nombreCompleto: "Pérez, Ana",
    fotoUrl: null,
    tipoPersona: "estudiantes",
    tipo: "entrada",
    fechaHora: `${HOY} 07:52:00`,
    origen: "kiosko",
    resultado: "puntual",
    minutosTardanza: 0,
    justificada: false,
    motivoJustificacion: null,
    justificadaEn: null,
    observacion: null,
    ...parcial,
  };
}

describe("RF-010: Marcaciones (HU1 y HU2)", () => {
  let service: MarcacionesService;
  let repo: Mocks<MarcacionesRepository>;
  let equipos: Mocks<EquiposService>;
  let turnos: Mocks<TurnosRepository>;
  let calendario: Mocks<CalendarioService>;
  let anios: Mocks<AniosAcademicosService>;
  let audit: Mocks<AuditService>;
  let variables: Mocks<VariablesSistemaService>;

  const credencial = (pin = "1234", extra = {}) => ({
    id: "cred-1",
    personaId: "per-est",
    pinHash: hashSha256(pin),
    activa: true,
    venceEn: null,
    intentosFallidos: 0,
    segundosBloqueo: 0,
    ...extra,
  });

  function horaServidor(hora: string, fecha = HOY) {
    jest.useFakeTimers({ now: new Date(`${fecha}T${hora}-05:00`) });
  }

  beforeEach(() => {
    repo = {
      findCredencialPorCodigo: jest.fn().mockResolvedValue(credencial()),
      registrarPinFallido: jest.fn().mockResolvedValue(0),
      limpiarIntentosPin: jest.fn(),
      findPersonaParaMarcar: jest.fn().mockResolvedValue(estudiante),
      tieneMatriculaVigente: jest.fn().mockResolvedValue(true),
      marcacionesDePersonaEnFecha: jest.fn().mockResolvedValue([]),
      insertar: jest
        .fn()
        .mockImplementation((d: Partial<MarcacionResponseDto>) =>
          Promise.resolve(marcacion({ ...d, id: "nueva" })),
        ),
      findById: jest.fn(),
      justificar: jest.fn(),
    };
    repo.clasesDeDocenteEnFecha = jest.fn().mockResolvedValue([]);
    repo.conBloqueoDelDia = jest.fn((_p: string, _f: string, trabajo: (r: unknown) => unknown) =>
      Promise.resolve(trabajo(repo)),
    ) as jest.Mock;
    repo.findById ??= jest.fn().mockResolvedValue(null);
    equipos = {
      validarKiosko: jest.fn().mockResolvedValue({
        valido: true,
        message: "ok",
        equipo: { proposito: "marcacion", usuariosPermitidos: "estudiantes" },
      }),
    };
    turnos = {
      findByAplicaA: jest
        .fn()
        .mockImplementation((a: string) =>
          Promise.resolve(a === "estudiantes" ? turnoEstudiantes : turnoDocentes),
        ),
    };
    calendario = {
      suspendeClasesEn: jest.fn().mockResolvedValue(false),
      // Por defecto el personal tampoco trabaja los días sin clases.
      fechasSinTrabajoPersonal: jest
        .fn()
        .mockImplementation(async ([f]: string[]) =>
          (await calendario.suspendeClasesEn!(f)) ? new Set([f]) : new Set(),
        ),
    };
    anios = { anioVigente: jest.fn().mockResolvedValue({ id: "anio-2027" }) };
    audit = { log: jest.fn().mockResolvedValue(undefined) };
    variables = {
      getValor: jest.fn().mockResolvedValue("30"),
      isActiva: jest.fn().mockResolvedValue(false),
    };
    service = new MarcacionesService(
      repo as unknown as MarcacionesRepository,
      equipos as unknown as EquiposService,
      turnos as unknown as TurnosRepository,
      calendario as unknown as CalendarioService,
      anios as unknown as AniosAcademicosService,
      audit as unknown as AuditService,
      variables as unknown as VariablesSistemaService,
    );
  });

  afterEach(() => jest.useRealTimers());

  describe("doble lectura en el mismo kiosko", () => {
    function docenteConEntradaEnKiosko(horaDeLaEntrada: string) {
      repo.findCredencialPorCodigo!.mockResolvedValue(credencial("1234", { personaId: "per-doc" }));
      repo.findPersonaParaMarcar!.mockResolvedValue({
        personaId: "per-doc",
        nombres: "Luis",
        nombreCompleto: "Rojas, Luis",
        fotoUrl: null,
        tipoPersona: "docentes",
        estudianteId: null,
        vigente: true,
      });
      equipos.validarKiosko!.mockResolvedValue({
        valido: true,
        message: "ok",
        equipo: { proposito: "marcacion", usuariosPermitidos: "docentes" },
      });
      variables.getValor!.mockImplementation((codigo: string) =>
        Promise.resolve(codigo === "marcacion.segundos_doble_lectura_kiosko" ? "60" : "30"),
      );
      // El primer envío ya quedó guardado cuando llega el segundo.
      repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
        { id: "m1", tipo: "entrada", fechaHora: `${HOY} ${horaDeLaEntrada}`, origen: "kiosko" },
      ]);
    }
    const marcar = () => service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });

    it.each(["07:40:00", "07:40:20", "07:40:59"])(
      "a las %s, tras una entrada de las 07:40:00, no genera una salida falsa",
      async (hora) => {
        horaServidor(hora);
        docenteConEntradaEnKiosko("07:40:00");
        const r = await marcar();
        expect(r).toMatchObject({
          registrada: false,
          mensaje: "Ya tiene una marcación registrada a las 07:40.",
        });
        expect(repo.insertar).not.toHaveBeenCalled();
      },
    );

    it("también si el segundo envío calculó su hora antes de que se guardara el primero", async () => {
      horaServidor("07:40:00");
      docenteConEntradaEnKiosko("07:40:01");
      expect((await marcar()).registrada).toBe(false);
      expect(repo.insertar).not.toHaveBeenCalled();
    });

    it("pasado el minuto, la segunda marca sí es la salida", async () => {
      horaServidor("07:41:00");
      docenteConEntradaEnKiosko("07:40:00");
      expect(await marcar()).toMatchObject({ registrada: true, tipo: "salida" });
    });

    it("con la variable en 0 se desactiva", async () => {
      horaServidor("07:40:20");
      docenteConEntradaEnKiosko("07:40:00");
      variables.getValor!.mockImplementation((codigo: string) =>
        Promise.resolve(codigo === "marcacion.segundos_doble_lectura_kiosko" ? "0" : "30"),
      );
      expect((await marcar()).registrada).toBe(true);
    });
  });

  it("CP-RF010-26: si ya marcó el reloj hace pocos minutos, el kiosko no genera una salida falsa", async () => {
    horaServidor("07:40:00");
    repo.findCredencialPorCodigo!.mockResolvedValue(credencial("1234", { personaId: "per-doc" }));
    repo.findPersonaParaMarcar!.mockResolvedValue({
      personaId: "per-doc",
      nombres: "Luis",
      nombreCompleto: "Rojas, Luis",
      fotoUrl: null,
      tipoPersona: "docentes",
      estudianteId: null,
      vigente: true,
    });
    equipos.validarKiosko!.mockResolvedValue({
      valido: true,
      message: "ok",
      equipo: { proposito: "marcacion", usuariosPermitidos: "docentes" },
    });
    repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
      { id: "m-reloj", tipo: "entrada", fechaHora: `${HOY} 07:30:00`, origen: "biometrico" },
    ]);

    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });

    expect(r.registrada).toBe(false);
    expect(r.mensaje).toBe("Ya tiene una marcación registrada a las 07:30.");
    expect(repo.insertar).not.toHaveBeenCalled();
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ tabla: "marcaciones_duplicadas_entre_vias" }),
    );
  });

  describe("RF-010 V10: el estudiante marca sin PIN", () => {
    const sinPin = (codigo: string) => service.marcarEnKiosko("tok", { codigo });

    beforeEach(() => {
      horaServidor("07:52:00");
      repo.findCredencialPorCarne = jest.fn().mockResolvedValue(null);
      repo.findCredencialPorDigitosDelCarne = jest.fn().mockResolvedValue(null);
      repo.findPersonaDeEstudiante = jest.fn().mockResolvedValue("per-est");
      repo.findPersonaIdPorDocumento = jest.fn().mockResolvedValue(null);
      repo.findCredencialDePersona = jest.fn().mockResolvedValue(null);
      variables.getValor!.mockImplementation((_c: string, porDefecto: unknown) =>
        Promise.resolve(porDefecto === "false" ? "false" : "30"),
      );
    });

    it("con su DNI o código registra la entrada, aunque no tenga carné", async () => {
      expect(await sinPin("70123456")).toMatchObject({ registrada: true, tipo: "entrada" });
      expect(repo.insertar).toHaveBeenCalledWith(
        expect.objectContaining({ personaId: "per-est", credencialId: null }),
      );
    });

    it("un carné anulado no sirve", async () => {
      repo.findCredencialPorCarne!.mockResolvedValue(credencial("1234", { activa: false }));
      await expect(sinPin("CR-1")).rejects.toThrow(ForbiddenException);
      expect(repo.insertar).not.toHaveBeenCalled();
    });

    it("en el kiosko de estudiantes un dato desconocido se rechaza", async () => {
      repo.findPersonaDeEstudiante!.mockResolvedValue(null);
      await expect(sinPin("99999999")).rejects.toThrow("DNI o código de estudiante incorrecto.");
    });

    it("el docente marca con su DNI o el QR del carné, sin PIN", async () => {
      repo.findPersonaDeEstudiante!.mockResolvedValue(null);
      repo.findPersonaIdPorDocumento!.mockResolvedValue("per-doc");
      repo.findPersonaParaMarcar!.mockResolvedValue(docente);
      equipos.validarKiosko!.mockResolvedValue({
        valido: true,
        message: "ok",
        equipo: { proposito: "marcacion", usuariosPermitidos: "docentes" },
      });
      expect(await sinPin("70123456")).toMatchObject({ registrada: true, tipo: "entrada" });
      expect(repo.insertar).toHaveBeenCalledWith(
        expect.objectContaining({ personaId: "per-doc", origen: "kiosko" }),
      );
    });

    it("el administrativo sigue marcando con PIN", async () => {
      repo.findPersonaDeEstudiante!.mockResolvedValue(null);
      repo.findPersonaIdPorDocumento!.mockResolvedValue("per-adm");
      repo.findPersonaParaMarcar!.mockResolvedValue({
        ...docente,
        personaId: "per-adm",
        tipoPersona: "administrativos",
      });
      equipos.validarKiosko!.mockResolvedValue({
        valido: true,
        message: "ok",
        equipo: { proposito: "marcacion", usuariosPermitidos: "administrativos,docentes" },
      });
      expect(await sinPin("70123456")).toMatchObject({ registrada: false, requierePin: true });
      expect(repo.insertar).not.toHaveBeenCalled();
    });

    it("si la variable exige el PIN, no registra sin él", async () => {
      variables.getValor!.mockResolvedValue("true");
      expect(await sinPin("70123456")).toMatchObject({ registrada: false, requierePin: true });
      expect(repo.insertar).not.toHaveBeenCalled();
    });
  });

  it("CP-RF010-01: estudiante marca a tiempo", async () => {
    horaServidor("07:52:00");
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.registrada).toBe(true);
    expect(r.resultado).toBe("puntual");
    expect(r.mensaje).toBe("Bienvenido(a), Ana. Entrada registrada a las 07:52.");
    expect(repo.insertar).toHaveBeenCalledWith(
      expect.objectContaining({ tipo: "entrada", origen: "kiosko", fechaHora: `${HOY} 07:52:00` }),
    );
  });

  it("CP-RF010-02: estudiante llega tarde y despacha alerta a apoderados", async () => {
    const notificaciones = { enviar: jest.fn().mockResolvedValue(undefined) };
    service = new MarcacionesService(
      repo as unknown as MarcacionesRepository,
      equipos as unknown as EquiposService,
      turnos as unknown as TurnosRepository,
      calendario as unknown as CalendarioService,
      anios as unknown as AniosAcademicosService,
      audit as unknown as AuditService,
      variables as unknown as VariablesSistemaService,
      notificaciones as unknown as NotificacionesService,
    );
    repo.findApoderadosDePersonaEstudiante = jest
      .fn()
      .mockResolvedValue([{ usuarioId: "apo-1", apoderadoNombre: "Juan Pérez" }]);

    horaServidor("08:05:00");
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.resultado).toBe("tardanza");
    expect(r.minutosTardanza).toBe(10);
    expect(r.mensaje).toBe("Ana, entrada registrada a las 08:05 con 10 minutos de tardanza.");
    expect(notificaciones.enviar).toHaveBeenCalledWith(
      expect.objectContaining({
        usuarioId: "apo-1",
        titulo: "Aviso de tardanza en ingreso",
      }),
    );
    const envioCall = (notificaciones.enviar.mock.calls[0] as [{ canales?: string[] }])[0];
    expect(envioCall.canales).toContain("in_app");
    expect(envioCall.canales).toContain("email");
    expect(envioCall.canales).toContain("webhook");
  });

  it("CP-RF010-03: segunda marcación no registra nada", async () => {
    horaServidor("09:00:00");
    repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
      { id: "m", tipo: "entrada", fechaHora: `${HOY} 07:52:00`, origen: "kiosko" },
    ]);
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.registrada).toBe(false);
    expect(r.mensaje).toBe("Ya registró su entrada hoy a las 07:52.");
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("CP-RF010-04: docente marca salida tras su entrada", async () => {
    horaServidor("14:03:00");
    equipos.validarKiosko!.mockResolvedValue({
      valido: true,
      message: "ok",
      equipo: { proposito: "marcacion", usuariosPermitidos: "docentes,administrativos" },
    });
    repo.findPersonaParaMarcar!.mockResolvedValue(docente);
    repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
      { id: "m", tipo: "entrada", fechaHora: `${HOY} 07:20:00`, origen: "kiosko" },
    ]);
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.tipo).toBe("salida");
    expect(r.mensaje).toBe("Hasta luego, Luis. Salida registrada a las 14:03.");
  });

  it("RF-010 V8: el personal que vuelve a marcar tras su salida no la cambia", async () => {
    horaServidor("15:00:00");
    equipos.validarKiosko!.mockResolvedValue({
      valido: true,
      message: "ok",
      equipo: { proposito: "marcacion", usuariosPermitidos: "docentes" },
    });
    repo.findPersonaParaMarcar!.mockResolvedValue(docente);
    repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
      { id: "a", tipo: "entrada", fechaHora: `${HOY} 07:20:00`, origen: "kiosko" },
      { id: "b", tipo: "salida", fechaHora: `${HOY} 14:03:00`, origen: "kiosko" },
    ]);
    repo.reemplazar = jest.fn();
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.registrada).toBe(false);
    expect(r.mensaje).toBe("Ya registró su entrada y su salida hoy.");
    expect(repo.reemplazar).not.toHaveBeenCalled();
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("CP-RF010-06: fuera de ventana se registra como fuera_de_turno", async () => {
    horaServidor("10:15:00");
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.registrada).toBe(true);
    expect(r.resultado).toBe("fuera_de_turno");
    expect(r.mensaje).toBe("Marcación registrada fuera del horario permitido.");
  });

  it("un día que suspende clases se registra como fuera_de_turno", async () => {
    horaServidor("07:50:00");
    calendario.suspendeClasesEn!.mockResolvedValue(true);
    const r = await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(r.resultado).toBe("fuera_de_turno");
  });

  it("CP-RF010-07: PIN o código incorrecto no registra", async () => {
    horaServidor("07:50:00");
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "9999" })).rejects.toThrow(
      new BadRequestException("Código o PIN incorrecto."),
    );
    repo.findCredencialPorCodigo!.mockResolvedValue(null);
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-X", pin: "1234" })).rejects.toThrow(
      "Código o PIN incorrecto.",
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("RF-010 V8: el intento que llega al máximo bloquea y dice cuánto falta", async () => {
    horaServidor("07:50:00");
    repo.registrarPinFallido!.mockResolvedValue(300);
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "9999" })).rejects.toThrow(
      "Vuelva a intentar en 5 minutos",
    );
    expect(repo.registrarPinFallido).toHaveBeenCalledWith("cred-1");
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("RF-010 V8: bloqueada, ni el PIN correcto marca y no cuenta más intentos", async () => {
    horaServidor("07:50:00");
    repo.findCredencialPorCodigo!.mockResolvedValue(
      credencial("1234", { intentosFallidos: 5, segundosBloqueo: 61 }),
    );
    await expect(
      service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" }),
    ).rejects.toMatchObject({
      status: 423,
      message: expect.stringContaining("1 minuto y 1 segundo") as unknown,
    });
    expect(repo.registrarPinFallido).not.toHaveBeenCalled();
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("RF-010 V8: el PIN correcto reinicia la cuenta de intentos", async () => {
    horaServidor("07:50:00");
    repo.findCredencialPorCodigo!.mockResolvedValue(credencial("1234", { intentosFallidos: 3 }));
    await service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" });
    expect(repo.limpiarIntentosPin).toHaveBeenCalledWith("cred-1");
  });

  it("CP-RF010-08: credencial anulada no registra", async () => {
    horaServidor("07:50:00");
    repo.findCredencialPorCodigo!.mockResolvedValue(credencial("1234", { activa: false }));
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" })).rejects.toThrow(
      new ForbiddenException("Su credencial no está activa. Acérquese a secretaría."),
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("CP-RF010-09: estudiante en el kiosko del personal", async () => {
    horaServidor("07:50:00");
    equipos.validarKiosko!.mockResolvedValue({
      valido: true,
      message: "ok",
      equipo: { proposito: "marcacion", usuariosPermitidos: "docentes,administrativos" },
    });
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" })).rejects.toThrow(
      "Este kiosko no es para su tipo de usuario.",
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("CP-RF010-10: estudiante sin matrícula vigente", async () => {
    horaServidor("07:50:00");
    repo.tieneMatriculaVigente!.mockResolvedValue(false);
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" })).rejects.toThrow(
      "No tiene matrícula vigente. Acérquese a secretaría.",
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("un kiosko de sesiones no sirve para marcar", async () => {
    equipos.validarKiosko!.mockResolvedValue({
      valido: true,
      message: "ok",
      equipo: { proposito: "sesiones", usuariosPermitidos: "docentes" },
    });
    await expect(service.marcarEnKiosko("tok", { codigo: "CR-1", pin: "1234" })).rejects.toThrow(
      ForbiddenException,
    );
  });

  describe("marcación manual", () => {
    beforeEach(() => horaServidor("09:00:00"));

    it("CP-RF010-12: se guarda como manual con la hora indicada y se audita", async () => {
      const r = await service.registrarManual(
        {
          personaId: "per-est",
          tipo: "entrada",
          hora: "07:50",
          observacion: "Kiosko sin conexión",
        },
        "user-sec",
        "1.1.1.1",
      );
      expect(r.origen).toBe("manual");
      expect(repo.insertar).toHaveBeenCalledWith(
        expect.objectContaining({
          origen: "manual",
          fechaHora: `${HOY} 07:50:00`,
          resultado: "puntual",
          observacion: "Kiosko sin conexión",
          registradaPorId: "user-sec",
          credencialId: null,
        }),
      );
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({ tabla: "marcaciones", accion: "crear", usuarioId: "user-sec" }),
      );
    });

    it("CP-RF010-13: sin observación no se guarda", async () => {
      await expect(
        service.registrarManual(
          { personaId: "per-est", tipo: "entrada", hora: "07:50", observacion: "  " },
          "u",
        ),
      ).rejects.toThrow("Indique el motivo de la marcación manual.");
      expect(repo.insertar).not.toHaveBeenCalled();
    });

    it("RF-010 V8: la entrada olvidada convierte la marca de la tarde en salida, con autor y sustento", async () => {
      horaServidor("16:00:00");
      repo.findPersonaParaMarcar!.mockResolvedValue({
        ...estudiante,
        personaId: "per-doc",
        tipoPersona: "docentes",
      });
      repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
        { id: "m-tarde", tipo: "entrada", fechaHora: `${HOY} 14:03:00`, origen: "kiosko" },
      ]);
      repo.findById!.mockResolvedValue(marcacion({ id: "m-tarde" }));
      repo.reetiquetar = jest.fn();

      await service.registrarManual(
        { personaId: "per-doc", tipo: "entrada", hora: "07:30", observacion: "Olvidó marcar" },
        "user-dir",
        "1.1.1.1",
      );

      expect(repo.reetiquetar).toHaveBeenCalledWith(
        "m-tarde",
        expect.objectContaining({ tipo: "salida" }),
      );
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          usuarioId: "user-dir",
          registroId: "m-tarde",
          valorNuevo: expect.objectContaining({
            tipo: "salida",
            sustento: "Olvidó marcar",
          }) as unknown,
        }),
      );
    });

    it("rechaza una hora futura", async () => {
      await expect(
        service.registrarManual(
          { personaId: "per-est", tipo: "entrada", hora: "11:00", observacion: "x" },
          "u",
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it("un estudiante no tiene salida", async () => {
      await expect(
        service.registrarManual(
          { personaId: "per-est", tipo: "salida", hora: "08:00", observacion: "x" },
          "u",
        ),
      ).rejects.toThrow("Los estudiantes solo registran entrada.");
    });

    it("no duplica una entrada ya registrada", async () => {
      repo.marcacionesDePersonaEnFecha!.mockResolvedValue([
        { id: "m", tipo: "entrada", fechaHora: `${HOY} 07:52:00`, origen: "kiosko" },
      ]);
      await expect(
        service.registrarManual(
          { personaId: "per-est", tipo: "entrada", hora: "07:50", observacion: "x" },
          "u",
        ),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe("panel del día", () => {
    it("CP-RF010-15: separa estudiantes y personal con tardanzas y quienes faltan", async () => {
      horaServidor("09:00:00");
      const grupo = {
        marcaron: [marcacion({ resultado: "tardanza" })],
        faltan: [{ personaId: "p2", nombreCompleto: "Gómez, Eva", detalle: "5.° A" }],
        totalTardanzas: 1,
      };
      repo.panelDelDia = jest.fn().mockResolvedValue({
        estudiantes: grupo,
        personal: { marcaron: [], faltan: [], totalTardanzas: 0 },
      });
      const r = await service.panelDeHoy();
      expect(repo.panelDelDia).toHaveBeenCalledWith(HOY, "anio-2027");
      expect(r.diaConClases).toBe(true);
      expect(r.estudiantes.totalTardanzas).toBe(1);
      expect(r.estudiantes.faltan).toHaveLength(1);
      expect(r.personal.marcaron).toHaveLength(0);
    });
  });

  describe("justificación", () => {
    it("CP-RF010-14: conserva el resultado y registra quién y cuándo", async () => {
      const tardanza = marcacion({ resultado: "tardanza", minutosTardanza: 5 });
      repo.findById!.mockResolvedValue(tardanza);
      repo.justificar!.mockResolvedValue({ ...tardanza, justificada: true });
      const r = await service.justificar(
        "mar-1",
        { motivo: "Cita médica con constancia" },
        "user-sub",
      );
      expect(r.resultado).toBe("tardanza");
      expect(r.justificada).toBe(true);
      expect(repo.justificar).toHaveBeenCalledWith(
        "mar-1",
        "Cita médica con constancia",
        "user-sub",
      );
      expect(audit.log).toHaveBeenCalled();
    });

    it("no justifica una marcación puntual", async () => {
      repo.findById!.mockResolvedValue(marcacion());
      await expect(service.justificar("mar-1", { motivo: "x" }, "u")).rejects.toThrow(
        BadRequestException,
      );
    });

    it("marcación inexistente", async () => {
      repo.findById!.mockResolvedValue(null);
      await expect(service.justificar("zz", { motivo: "x" }, "u")).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
