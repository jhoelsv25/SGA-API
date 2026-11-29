import { catalogosFake } from "../../helpers/catalogos.fake";
import * as fs from "node:fs";
import {
  borrarArchivoJustificacion,
  guardarArchivoJustificacion,
  prepararArchivoJustificacion,
} from "../../../src/features/sesiones-clase/utils/archivo-justificacion.util";
import { SesionesJustificacionesService } from "../../../src/features/sesiones-clase/services/sesiones-justificaciones.service";

const MENSAJE = "Adjunte un PDF, una imagen o un documento Word menor de 10 MB.";

const archivo = (originalname: string, bytes: number[], size = bytes.length) =>
  ({ originalname, size, buffer: Buffer.from(bytes) }) as Express.Multer.File;

const PDF = [0x25, 0x50, 0x44, 0x46, 0x2d];

describe("RF-011 V7: archivo de la justificación", () => {
  it.each([
    ["certificado.pdf", PDF],
    ["foto.JPG", [0xff, 0xd8, 0xff, 0xe0]],
    ["foto.png", [0x89, 0x50, 0x4e, 0x47]],
    ["constancia.doc", [0xd0, 0xcf, 0x11, 0xe0]],
    ["constancia.docx", [0x50, 0x4b, 0x03, 0x04]],
  ])("CP-RF011-V7: acepta %s", (nombre, bytes) => {
    const preparado = prepararArchivoJustificacion(archivo(nombre, bytes));
    expect(preparado.url).toMatch(/^\/uploads\/justificaciones\/[0-9a-f-]{36}\.\w+$/);
  });

  it.each([
    ["programa.exe", [0x4d, 0x5a, 0x90]],
    ["disfrazado.pdf", [0x4d, 0x5a, 0x90, 0x00]],
    ["pagina.html", [0x3c, 0x68, 0x74, 0x6d]],
    ["sin-extension", PDF],
  ])("CP-RF011-V7: rechaza %s", (nombre, bytes) => {
    expect(() => prepararArchivoJustificacion(archivo(nombre, bytes))).toThrow(MENSAJE);
  });

  it("CP-RF011-V7: rechaza un archivo de 10 MB y acepta uno apenas menor", () => {
    const diezMb = 10 * 1024 * 1024;
    expect(() => prepararArchivoJustificacion(archivo("a.pdf", PDF, diezMb))).toThrow(MENSAJE);
    expect(() => prepararArchivoJustificacion(archivo("a.pdf", PDF, diezMb - 1))).not.toThrow();
  });

  describe("al solicitar", () => {
    const repo = {
      valoresVariables: jest.fn(),
      solicitarJustificacion: jest.fn(),
      resolverJustificacion: jest.fn(),
      historialJustificaciones: jest.fn(),
    };
    const ctx = {
      docenteDelUsuario: jest.fn(),
      requireSesion: jest.fn(),
      exigirBimestreAbierto: jest.fn(),
    };
    const audit = { log: jest.fn() };
    const servicio = new SesionesJustificacionesService(
      repo as never,
      audit as never,
      ctx as never,
      catalogosFake(),
    );
    const usuario = { id: "u-doc" } as never;
    let escribir: jest.SpyInstance;

    beforeEach(() => {
      jest.clearAllMocks();
      repo.valoresVariables.mockResolvedValue(
        new Map([
          ["sesion.justificacion_aviso_dias", "3"],
          ["sesion.permisos_personales_max_anio", "3"],
          ["sesion.justificacion_motivos_con_documento", "descanso_medico"],
        ]),
      );
      ctx.docenteDelUsuario.mockResolvedValue("doc-1");
      ctx.requireSesion.mockResolvedValue({
        docenteId: "doc-1",
        estado: "no_cumplida",
        fecha: "2028-05-16",
        justificacion: null,
      });
      jest.spyOn(fs.promises, "mkdir").mockResolvedValue(undefined);
      escribir = jest.spyOn(fs.promises, "writeFile").mockResolvedValue(undefined);
      jest.spyOn(fs.promises, "rm").mockResolvedValue(undefined);
    });

    afterEach(() => jest.restoreAllMocks());

    it("CP-RF011-V7: el archivo cumple el documento obligatorio y queda guardado", async () => {
      await servicio.solicitarJustificacion(
        "ses-1",
        { motivo: "descanso_medico" },
        usuario,
        undefined,
        archivo("certificado.pdf", PDF),
      );
      expect(escribir).toHaveBeenCalledTimes(1);
      expect(repo.solicitarJustificacion).toHaveBeenCalledWith(
        "ses-1",
        expect.objectContaining({
          documentoUrl: null,
          archivoUrl: expect.stringMatching(/^\/uploads\/justificaciones\/.+\.pdf$/) as string,
        }),
      );
    });

    it("CP-RF011-V7: guarda el enlace y el archivo si llegan los dos", async () => {
      await servicio.solicitarJustificacion(
        "ses-1",
        { motivo: "descanso_medico", documentoUrl: "https://x/cert.pdf" },
        usuario,
        undefined,
        archivo("certificado.pdf", PDF),
      );
      expect(repo.solicitarJustificacion).toHaveBeenCalledWith(
        "ses-1",
        expect.objectContaining({
          documentoUrl: "https://x/cert.pdf",
          archivoUrl: expect.any(String) as string,
        }),
      );
    });

    it("CP-RF011-V7: no escribe el archivo si la solicitud no procede", async () => {
      ctx.requireSesion.mockResolvedValue({ docenteId: "otro", estado: "no_cumplida" });
      await expect(
        servicio.solicitarJustificacion(
          "ses-1",
          { motivo: "descanso_medico" },
          usuario,
          undefined,
          archivo("certificado.pdf", PDF),
        ),
      ).rejects.toThrow();
      expect(escribir).not.toHaveBeenCalled();
    });

    it("CP-RF011-V7: borra el archivo si no se pudo registrar la solicitud", async () => {
      repo.solicitarJustificacion.mockRejectedValueOnce(new Error("sin base"));
      await expect(
        servicio.solicitarJustificacion(
          "ses-1",
          { motivo: "descanso_medico" },
          usuario,
          undefined,
          archivo("certificado.pdf", PDF),
        ),
      ).rejects.toThrow("sin base");
      expect(fs.promises.rm).toHaveBeenCalledTimes(1);
    });

    it("CP-RF011-V7: al resolver se guarda el rol con el que actuó", async () => {
      ctx.requireSesion.mockResolvedValue({
        docenteId: "doc-1",
        estado: "no_cumplida",
        fecha: "2028-05-16",
        justificacion: { estado: "solicitada", motivoCodigo: "descanso_medico" },
      });
      await servicio.aprobarJustificacion("ses-1", "u-sub", undefined, {}, "Subdirector");
      await servicio.rechazarJustificacion(
        "ses-1",
        { comentario: "Falta firma" },
        "u-adm",
        undefined,
        "Administrador",
      );
      expect(repo.resolverJustificacion.mock.calls).toEqual([
        ["ses-1", "aprobada", "u-sub", null, "Subdirector"],
        ["ses-1", "rechazada", "u-adm", "Falta firma", "Administrador"],
      ]);
    });

    it("CP-RF011-V7: el historial pasa los filtros al repositorio", async () => {
      repo.historialJustificaciones.mockResolvedValue([]);
      const filtros = { desde: "2028-05-01", estado: "aprobada" as const };
      await servicio.historialJustificaciones(filtros);
      expect(repo.historialJustificaciones).toHaveBeenCalledWith(filtros);
    });
  });

  it("CP-RF011-V7: guardar y borrar usan la ruta preparada", async () => {
    const preparado = prepararArchivoJustificacion(archivo("a.pdf", PDF));
    await guardarArchivoJustificacion(preparado);
    expect(fs.readFileSync(preparado.ruta)).toEqual(Buffer.from(PDF));
    await borrarArchivoJustificacion(preparado);
    expect(fs.existsSync(preparado.ruta)).toBe(false);
  });
});
