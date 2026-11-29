import { MENSAJES_TABLAS } from "@/features/catalogos/constants";
import { CatalogoCurricularAltasService } from "@/features/planificacion-sesiones/services/catalogo-curricular-altas.service";

const actor = { id: "u", personaId: "p", rol: "Director" } as never;

function armar(nombres: string[] = [], existe = true) {
  const repo = {
    areaId: jest.fn().mockResolvedValue(null),
    elemento: jest.fn().mockResolvedValue(existe ? { nombre: "X", activo: true } : null),
    nombres: jest.fn().mockResolvedValue(nombres),
    insertar: jest.fn().mockResolvedValue("n-1"),
    cambiarActivo: jest.fn(),
  };
  const audit = { log: jest.fn() };
  const service = new CatalogoCurricularAltasService(repo as never, audit as never);
  return { service, repo, audit };
}

/** RF-026, HU3. */
describe("RF-026: catálogo curricular", () => {
  it("registra una competencia transversal y la deja en la bitácora", async () => {
    const { service, repo, audit } = armar();
    const r = await service.crearCompetencia({ nombre: "  Gestiona su aprendizaje " }, actor);
    expect(r).toEqual({ mensaje: MENSAJES_TABLAS.CREADO, id: "n-1" });
    expect(repo.insertar).toHaveBeenCalledWith({
      nivel: "competencia",
      areaId: null,
      nombre: "Gestiona su aprendizaje",
    });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ accion: "crear", tabla: "competencias_curriculares" }),
    );
  });

  it("rechaza un área que no existe", async () => {
    const { service, repo } = armar();
    await expect(
      service.crearCompetencia({ nombre: "Lee", areaCodigo: "xx" }, actor),
    ).rejects.toThrow("El área curricular no existe.");
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("no repite nombres", async () => {
    const { service, repo } = armar(["Enfoque Ambiental"]);
    await expect(service.crearEnfoque("enfoque ambiental", actor)).rejects.toThrow(
      MENSAJES_TABLAS.NOMBRE_REPETIDO,
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("una capacidad necesita una competencia existente", async () => {
    const { service, repo } = armar([], false);
    await expect(service.crearHijo("capacidad", "c", "Obtiene", actor)).rejects.toThrow(
      MENSAJES_TABLAS.VALOR_NO_ENCONTRADO,
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("da de baja sin borrar y guarda el estado anterior", async () => {
    const { service, repo, audit } = armar();
    await service.cambiarActivo("valor", "v-1", false, actor);
    expect(repo.cambiarActivo).toHaveBeenCalledWith("valor", "v-1", false);
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        tabla: "enfoques_valores",
        valorAnterior: { nombre: "X", activo: true },
        valorNuevo: { activo: false },
      }),
    );
  });
});
