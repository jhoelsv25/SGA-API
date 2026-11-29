import { Reflector } from "@nestjs/core";
import { MENU_HORARIOS, MENU_REPORTES } from "@/common/constants";
import { MENU_ACCESS_KEY } from "@/common/decorators";
import { HorariosController } from "@/features/horarios/horarios.controller";

describe("RF-008: descarga de horarios de otras secciones", () => {
  const reflector = new Reflector();
  const { descargarPdfConsolidado, descargarPdfSeccion, descargarPdfEstudiante } =
    HorariosController.prototype;

  it.each([
    ["de todo el colegio", descargarPdfConsolidado],
    ["de cualquier sección", descargarPdfSeccion],
  ])("el PDF %s exige gestión de horarios o el centro de reportes", (_caso, endpoint) => {
    expect(reflector.get<string[]>(MENU_ACCESS_KEY, endpoint)).toEqual([
      MENU_HORARIOS,
      MENU_REPORTES,
    ]);
  });

  it("el PDF de la propia sección sigue disponible para estudiantes y apoderados", () => {
    expect(reflector.get<string[]>(MENU_ACCESS_KEY, descargarPdfEstudiante)).toBeUndefined();
  });
});
