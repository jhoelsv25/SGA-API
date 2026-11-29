import { catalogosFake } from "../../helpers/catalogos.fake";
import { AuditService } from "@/common/services/audit.service";
import { AniosAcademicosService } from "@/features/anio-escolar/anios.service";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";
import { CalendarioService } from "@/features/calendario/calendario.service";
import { totalFueraDeClase } from "@/features/consolidado-docente/repositories/consolidado/calcular-metricas";
import { EquiposService } from "@/features/equipos/equipos.service";
import { MarcacionesService } from "@/features/marcaciones/services/marcaciones.service";
import {
  SesionesClaseRepository,
  SesionesClaseService,
  VARIABLES_SESION,
  minutosPerdidosAlSalir,
  type SesionResponseDto,
} from "@/features/sesiones-clase";

type Mocks<T> = { [K in keyof T]?: jest.Mock };

const HOY = "2028-05-16";
const AYER = "2028-05-15";

/** Sesión de 45 minutos con 5 de retraso que se cerró sin firma de salida. */
const sinSalida = (p: Partial<SesionResponseDto> = {}): SesionResponseDto => ({
  id: "ses-1",
  fecha: AYER,
  horaInicio: "08:30",
  horaFin: "09:15",
  cursoNombre: "Matemática",
  seccionNombre: "5.° A",
  docenteId: "doc-1",
  docenteNombre: "Quispe, Juan",
  docenteTitularNombre: null,
  estado: "parcial",
  tema: "Fracciones",
  horaIngreso: "08:50",
  horaSalida: "09:15",
  minutosRetraso: 20,
  minutosPerdidos: 45,
  salidaAutomatica: true,
  observaciones: "Sin firma de salida",
  justificacion: null,
  ...p,
});

const director = { id: "u-dir", role: "Director", username: "dir" } as AuthenticatedUser;
const sustento = "El portero confirma la hora de salida";

describe("RF-011 V8: salida real de una sesión sin firma", () => {
  let service: SesionesClaseService;
  let repo: Mocks<SesionesClaseRepository>;
  let anios: Mocks<AniosAcademicosService>;
  let audit: Mocks<AuditService>;

  const registrar = (hora: string, usuario = director) =>
    service.registrarSalidaReal("ses-1", { hora, sustento }, usuario);

  beforeEach(() => {
    jest.useFakeTimers({ now: new Date(`${HOY}T10:00:00-05:00`) });
    repo = {
      valoresVariables: jest.fn().mockResolvedValue(
        new Map([
          [VARIABLES_SESION.MINUTOS_ANTES_FIRMA_INGRESO, "15"],
          [VARIABLES_SESION.TOLERANCIA_INGRESO, "15"],
          [VARIABLES_SESION.TOLERANCIA_SALIDA, "15"],
          [VARIABLES_SESION.SALIDA_AUTOMATICA, "true"],
        ]),
      ),
      findById: jest.fn().mockResolvedValue(sinSalida()),
      registrarSalidaReal: jest.fn().mockResolvedValue(true),
      sesionesSinSalida: jest.fn().mockResolvedValue([sinSalida()]),
    };
    anios = {
      anioVigente: jest.fn().mockResolvedValue({ id: "anio", estado: "en_curso", bimestres: [] }),
      sesionesBloqueadasEn: jest.fn().mockResolvedValue(false),
    };
    audit = { log: jest.fn().mockResolvedValue(undefined) };
    service = new SesionesClaseService(
      repo as unknown as SesionesClaseRepository,
      {} as EquiposService,
      {} as MarcacionesService,
      anios as unknown as AniosAcademicosService,
      {} as CalendarioService,
      audit as unknown as AuditService,
      catalogosFake(),
    );
  });

  afterEach(() => jest.useRealTimers());

  it("CP-RF011-56: lista las sesiones sin firma de salida del año en curso", async () => {
    await expect(service.sesionesSinSalida()).resolves.toHaveLength(1);
    expect(repo.sesionesSinSalida).toHaveBeenCalledWith("anio");
  });

  it("CP-RF011-57: salida al terminar la clase deja solo el retraso", async () => {
    const respuesta = await registrar("09:15");
    expect(repo.registrarSalidaReal).toHaveBeenCalledWith("ses-1", {
      hora: "09:15",
      minutosPerdidos: 20,
      estado: "parcial",
      observaciones: `Salida registrada con sustento: ${sustento}`,
    });
    expect(respuesta.mensaje).toBe(
      "Salida registrada a las 09:15. Sesión parcial: 20 minutos perdidos.",
    );
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        usuarioId: "u-dir",
        valorAnterior: expect.objectContaining({ minutosPerdidos: 45 }) as unknown,
        valorNuevo: expect.objectContaining({ minutosPerdidos: 20, sustento }) as unknown,
      }),
    );
  });

  it("CP-RF011-57: sin retraso y a su hora queda cumplida", async () => {
    repo.findById!.mockResolvedValue(sinSalida({ horaIngreso: "08:30", minutosRetraso: 0 }));
    await registrar("09:10");
    expect(repo.registrarSalidaReal).toHaveBeenCalledWith(
      "ses-1",
      expect.objectContaining({ minutosPerdidos: 0, estado: "cumplida" }),
    );
  });

  it("CP-RF011-58: una salida antes de la tolerancia suma al retraso", async () => {
    await registrar("08:55");
    expect(repo.registrarSalidaReal).toHaveBeenCalledWith(
      "ses-1",
      expect.objectContaining({ minutosPerdidos: 40 }),
    );
  });

  it("CP-RF011-59: rechaza una hora anterior al ingreso", async () => {
    await expect(registrar("08:40")).rejects.toThrow("anterior al ingreso (08:50)");
    expect(repo.registrarSalidaReal).not.toHaveBeenCalled();
  });

  it("CP-RF011-59: en una sesión de hoy rechaza una hora futura", async () => {
    repo.findById!.mockResolvedValue(sinSalida({ fecha: HOY }));
    await expect(registrar("10:30")).rejects.toThrow("posterior a la hora actual");
  });

  it("CP-RF011-60: exige sustento", async () => {
    await expect(
      service.registrarSalidaReal("ses-1", { hora: "09:15", sustento: "   " }, director),
    ).rejects.toThrow("Indique el sustento");
  });

  it("CP-RF011-61: no aplica a una salida firmada ni a una sesión no cumplida", async () => {
    repo.findById!.mockResolvedValue(sinSalida({ salidaAutomatica: false }));
    await expect(registrar("09:15")).rejects.toThrow("sin firma de salida");
    repo.findById!.mockResolvedValue(sinSalida({ estado: "no_cumplida", horaIngreso: null }));
    await expect(registrar("09:15")).rejects.toThrow("sin firma de salida");
    expect(repo.registrarSalidaReal).not.toHaveBeenCalled();
  });

  it("CP-RF011-61: aplica cuando la hora automática está desactivada", async () => {
    repo.findById!.mockResolvedValue(sinSalida({ salidaAutomatica: false, horaSalida: null }));
    await registrar("09:15");
    expect(repo.registrarSalidaReal).toHaveBeenCalled();
  });

  it("CP-RF011-62: con el bimestre cerrado no se registra", async () => {
    anios.sesionesBloqueadasEn!.mockResolvedValue(true);
    await expect(registrar("09:15")).rejects.toThrow();
    expect(repo.registrarSalidaReal).not.toHaveBeenCalled();
  });

  it("CP-RF011-62: simulando a otro usuario no se registra", async () => {
    await expect(
      registrar("09:15", { ...director, impersonatedBy: "u-adm" } as unknown as AuthenticatedUser),
    ).rejects.toThrow();
    expect(repo.registrarSalidaReal).not.toHaveBeenCalled();
  });
});

describe("RF-011 V8: minutos perdidos", () => {
  const base = { horaInicio: "08:30", horaFin: "09:15", toleranciaSalida: 15 };

  it("nunca pasan de la duración de la sesión", () => {
    expect(minutosPerdidosAlSalir({ ...base, horaSalida: "08:20", minutosRetraso: 0 })).toBe(45);
  });

  it("CP-RF013-55: el total fuera de clase no cuenta dos veces una sesión perdida", () => {
    const sesiones = [
      { id: "no-firmada", duracion: 45, minutosPerdidos: 45 },
      { id: "firmada", duracion: 45, minutosPerdidos: 20 },
    ];
    const ausencias = [
      { sesionId: "no-firmada", minutos: 15 },
      { sesionId: "firmada", minutos: 10 },
    ];
    expect(totalFueraDeClase(sesiones, ausencias)).toBe(75);
  });
});
