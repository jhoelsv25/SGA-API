import "reflect-metadata";
import { rolesExigidos } from "../../helpers/roles-exigidos";
import { CredencialesController } from "@/features/credenciales/credenciales.controller";

describe("RF-007: quién cambia el PIN de marcación", () => {
  const metodos = CredencialesController.prototype as unknown as Record<string, object>;

  it("solo Soporte TI cambia el PIN de una persona", () => {
    expect(rolesExigidos(metodos.cambiarPinPersona)).toEqual(["Soporte TI"]);
  });

  it("no existe el cambio del PIN propio", () => {
    expect(metodos.cambiarMiPin).toBeUndefined();
  });
});
