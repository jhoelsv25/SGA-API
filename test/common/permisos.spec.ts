import { readFileSync } from "node:fs";
import { CATALOGO_PERMISOS, rolesDe, tienePermiso } from "@/common/permisos";
import { guardarConfigurados } from "@/common/permisos/permisos.registro";

describe("Permisos por variable", () => {
  afterEach(() => guardarConfigurados(new Map()));

  it("la migración siembra cada permiso con sus roles iniciales", () => {
    // Los permisos nuevos se siembran en migraciones posteriores a la 0054.
    const sql = [
      "drizzle/0054_permisos_por_variable.sql",
      "drizzle/0061_permiso_biometrico_equipos.sql",
      "drizzle/0064_marcas_rechazadas_biometrico.sql",
      "drizzle/0065_usuarios_biometrico.sql",
      "drizzle/0078_rf027_avisos_portal.sql",
      "drizzle/0084_permiso_perfil_datos_criticos.sql",
    ]
      .map((ruta) => readFileSync(ruta, "utf8"))
      .join("\n");
    for (const [codigo, { roles }] of Object.entries(CATALOGO_PERMISOS)) {
      expect(sql).toContain(`SELECT '${codigo}',`);
      expect(sql).toContain(
        `'lista', '${roles.join(",")}'\nWHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = '${codigo}')`,
      );
    }
  });

  it("sin variable rigen los roles iniciales y con variable manda lo configurado", () => {
    expect(rolesDe("permiso.pin.cambiar")).toEqual(["Soporte TI"]);
    guardarConfigurados(new Map([["permiso.pin.cambiar", "Administrador, Secretaria"]]));
    expect(tienePermiso("permiso.pin.cambiar", "Secretaria")).toBe(true);
    expect(tienePermiso("permiso.pin.cambiar", "Soporte TI")).toBe(false);
  });
});
