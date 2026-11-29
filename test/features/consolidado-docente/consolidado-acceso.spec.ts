import { ForbiddenException } from "@nestjs/common";
import { exigirAccesoAlConsolidado } from "@/features/consolidado-docente/services/consolidado/exigir-acceso";
import { obtenerDetalle } from "@/features/consolidado-docente/services/consolidado/obtener-detalle";
import { descargarFichaPdf } from "@/features/consolidado-docente/services/consolidado/resolver-solicitud";
import type { ConsolidadoDocenteServiceDeps } from "@/features/consolidado-docente/services/consolidado/deps";

const actor = (role: string) => ({ id: "u", roleId: "r", role, personaId: `per-${role}` });

describe("CP-RF013-20: quién ve el consolidado y la ficha de un docente", () => {
  const repository = {
    obtenerConsolidadoPorId: jest.fn().mockResolvedValue({ id: "cons-1", docenteId: "doc-1" }),
    obtenerDocenteDePersona: jest.fn((personaId: string) =>
      Promise.resolve(personaId === "per-Docente" ? { id: "doc-1" } : null),
    ),
    obtenerPeriodo: jest.fn(),
    obtenerDetalleSesiones: jest.fn(),
  };
  const deps = { repository } as unknown as ConsolidadoDocenteServiceDeps;

  beforeEach(() => jest.clearAllMocks());

  it.each(["Estudiante", "Apoderado", "Secretaria", "Soporte TI"])(
    "%s no ve el detalle ni descarga la ficha",
    async (role) => {
      await expect(obtenerDetalle(deps, "cons-1", actor(role))).rejects.toThrow(ForbiddenException);
      await expect(descargarFichaPdf(deps, "cons-1", actor(role))).rejects.toThrow(
        ForbiddenException,
      );
      expect(repository.obtenerDetalleSesiones).not.toHaveBeenCalled();
    },
  );

  it.each(["Director", "Subdirector", "Administrador", "Docente"])(
    "%s sí puede (el docente, el suyo)",
    async (role) => {
      await expect(exigirAccesoAlConsolidado(deps, "doc-1", actor(role))).resolves.toBeUndefined();
    },
  );

  it("un docente no ve el consolidado de otro", async () => {
    await expect(exigirAccesoAlConsolidado(deps, "doc-2", actor("Docente"))).rejects.toThrow(
      ForbiddenException,
    );
  });
});
