import { BadRequestException, ConflictException, ForbiddenException } from "@nestjs/common";
import { guardarConfigurados } from "@/common/permisos/permisos.registro";
import { MiPerfilService } from "@/features/mi-perfil/mi-perfil.service";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";

const persona = {
  id: "p-1",
  tipoDocumento: "dni",
  numeroDocumento: "12345678",
  nombres: "Ana",
  apellidoPaterno: "Quispe",
  apellidoMaterno: "Rojas",
  fechaNacimiento: "1980-05-01",
  sexo: "F",
  direccion: null,
  distrito: null,
  telefono: null,
  celular: null,
  correo: null,
  codigoBiometrico: null,
};

const usuario = (role: string): AuthenticatedUser => ({
  id: "u-1",
  username: "ana",
  roleId: "r-1",
  role,
  personaId: "p-1",
});

function preparar(documentoDeOtra = false) {
  const repo = {
    persona: jest.fn().mockResolvedValue(persona),
    docente: jest.fn().mockResolvedValue(null),
    estudiante: jest.fn().mockResolvedValue(null),
    apoderado: jest.fn().mockResolvedValue(null),
    cuenta: jest.fn().mockResolvedValue(null),
    correoDeOtra: jest.fn().mockResolvedValue(false),
    documentoDeOtra: jest.fn().mockResolvedValue(documentoDeOtra),
    actualizar: jest.fn().mockResolvedValue(undefined),
  };
  const variables = {
    getValor: jest.fn((_c: string, inicial: string) => Promise.resolve(inicial)),
  };
  const audit = { log: jest.fn() };
  const permisos = { refrescarSiVence: jest.fn().mockResolvedValue(undefined) };
  const service = new MiPerfilService(
    repo as never,
    variables as never,
    audit as never,
    permisos as never,
  );
  return { service, repo, audit };
}

describe("Mi perfil: datos críticos solo con el permiso por variable", () => {
  afterEach(() => guardarConfigurados(new Map()));

  it("el Director ve sus datos críticos editables y el Docente no", async () => {
    const { service } = preparar();
    expect((await service.obtener(usuario("Director"))).criticos.editables).toBe(true);
    expect((await service.obtener(usuario("Docente"))).criticos.editables).toBe(false);
  });

  it("el Docente no corrige datos críticos", async () => {
    const { service, repo } = preparar();
    await expect(
      service.actualizar(usuario("Docente"), { persona: { nombres: "Anita" }, motivo: "Error" }),
    ).rejects.toThrow(ForbiddenException);
    expect(repo.actualizar).not.toHaveBeenCalled();
  });

  it("el permiso lo manda la variable, no el código", async () => {
    guardarConfigurados(new Map([["permiso.perfil.datos_criticos", "Secretaria"]]));
    const { service } = preparar();
    expect((await service.obtener(usuario("Secretaria"))).criticos.editables).toBe(true);
    expect((await service.obtener(usuario("Director"))).criticos.editables).toBe(false);
  });

  it("exige motivo", async () => {
    const { service } = preparar();
    await expect(
      service.actualizar(usuario("Director"), { persona: { nombres: "Anita" } }),
    ).rejects.toThrow(BadRequestException);
  });

  it("corrige con motivo y lo deja en la bitácora con el valor anterior", async () => {
    const { service, repo, audit } = preparar();
    await service.actualizar(
      usuario("Administrador"),
      { persona: { nombres: "Anita", celular: "999888777" }, motivo: "Error de digitación" },
      "1.1.1.1",
    );
    expect(repo.actualizar).toHaveBeenCalledWith("persona", "p-1", {
      celular: "999888777",
      nombres: "Anita",
    });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        tabla: "personas",
        valorAnterior: { nombres: "Ana" },
        valorNuevo: {
          nombres: "Anita",
          motivo: "Error de digitación",
          origen: "mi_perfil_datos_criticos",
        },
      }),
    );
  });

  it("valida DNI, sexo, fecha y documento repetido", async () => {
    const { service } = preparar();
    const director = usuario("Director");
    const motivo = "Corrección de datos";
    await expect(
      service.actualizar(director, { persona: { numeroDocumento: "123" }, motivo }),
    ).rejects.toThrow(BadRequestException);
    await expect(service.actualizar(director, { persona: { sexo: "X" }, motivo })).rejects.toThrow(
      BadRequestException,
    );
    await expect(
      service.actualizar(director, { persona: { fechaNacimiento: "2999-01-01" }, motivo }),
    ).rejects.toThrow(BadRequestException);
    await expect(
      service.actualizar(director, { persona: { nombres: "" }, motivo }),
    ).rejects.toThrow(BadRequestException);
    const otro = preparar(true);
    await expect(
      otro.service.actualizar(director, { persona: { numeroDocumento: "87654321" }, motivo }),
    ).rejects.toThrow(ConflictException);
  });
});
