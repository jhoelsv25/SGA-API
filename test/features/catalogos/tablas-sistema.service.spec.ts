import { CatalogosService } from "@/features/catalogos/catalogos.service";
import { MENSAJES_TABLAS, type DefinicionTabla } from "@/features/catalogos/constants";
import type {
  CatalogosRepository,
  DatosValor,
  ValorTabla,
} from "@/features/catalogos/repositories";
import { TablasSistemaService } from "@/features/catalogos/tablas-sistema.service";
import { codigoDesdeNombre, estaDisponible } from "@/features/catalogos/utils";
import { valoresDe } from "../../helpers/catalogos.fake";

const director = { id: "u-dir", role: "Director", roleId: "r-dir" } as never;
const secretaria = { id: "u-sec", role: "Secretaria", roleId: "r-sec" } as never;

/** Repositorio en memoria sobre los valores iniciales. */
function armar(opciones: { tieneMenu?: boolean; roles?: string[] } = {}) {
  const tablas = new Map<string, ValorTabla[]>();
  const de = (clave: string) => {
    if (!tablas.has(clave)) tablas.set(clave, valoresDe(clave));
    return tablas.get(clave)!;
  };
  const repo = {
    listar: jest.fn((t: DefinicionTabla) => Promise.resolve(de(t.clave).map((v) => ({ ...v })))),
    insertar: jest.fn((t: DefinicionTabla, codigo: string, datos: DatosValor) => {
      de(t.clave).push({ ...datos, id: `nuevo-${codigo}`, codigo });
      return Promise.resolve(`nuevo-${codigo}`);
    }),
    actualizar: jest.fn((t: DefinicionTabla, id: string, datos: DatosValor) => {
      Object.assign(
        de(t.clave).find((v) => v.id === id)!,
        datos,
      );
      return Promise.resolve();
    }),
    rolesQueAdministran: jest
      .fn()
      .mockResolvedValue(opciones.roles ?? ["Administrador", "Director"]),
  };
  const catalogos = new CatalogosService(repo as unknown as CatalogosRepository);
  const rolMenus = { tieneMenu: jest.fn().mockResolvedValue(opciones.tieneMenu ?? true) };
  const audit = { log: jest.fn() };
  const service = new TablasSistemaService(
    repo as unknown as CatalogosRepository,
    catalogos,
    rolMenus as never,
    audit as never,
  );
  return { service, catalogos, repo, rolMenus, audit };
}

describe("RF-026: administrar una tabla", () => {
  it("muestra todos los valores y si el rol puede cambiarlos", async () => {
    const { service, rolMenus } = armar();
    const tabla = await service.consultar("parentescos", director);
    expect(tabla.puedeEditar).toBe(true);
    expect(tabla.valores).toHaveLength(10);
    expect(rolMenus.tieneMenu).toHaveBeenCalledWith("r-dir", "/admin/tablas/parentescos");
  });

  it("registra un valor con código propio, al final, activo y en la bitácora", async () => {
    const { service, audit } = armar();
    const r = await service.crear("parentescos", { nombre: "Padrastro" }, director);
    expect(r.mensaje).toBe(MENSAJES_TABLAS.CREADO);
    expect(r.valor).toMatchObject({ codigo: "padrastro", orden: 11, disponible: true });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ accion: "crear", tabla: "valores_catalogo", valorAnterior: null }),
    );
  });

  it("no repite nombres aunque cambien mayúsculas o tildes", async () => {
    const { service, repo } = armar();
    await expect(service.crear("parentescos", { nombre: "  madre " }, director)).rejects.toThrow(
      MENSAJES_TABLAS.NOMBRE_REPETIDO,
    );
    await expect(service.crear("parentescos", { nombre: "tia" }, director)).rejects.toThrow(
      MENSAJES_TABLAS.NOMBRE_REPETIDO,
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("cambiar el nombre conserva el código y registra el valor anterior", async () => {
    const { service, audit } = armar();
    const r = await service.actualizar(
      "motivos-justificacion",
      "motivo_justificacion-licencia",
      { nombre: "Licencia con goce" },
      director,
    );
    expect(r.valor).toMatchObject({ codigo: "licencia", nombre: "Licencia con goce" });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        valorAnterior: expect.objectContaining({ nombre: "Licencia" }) as unknown,
        valorNuevo: expect.objectContaining({ nombre: "Licencia con goce" }) as unknown,
      }),
    );
  });

  it("da de baja y reactiva sin borrar", async () => {
    const { service, catalogos } = armar();
    const id = "parentesco-tio";
    const baja = await service.actualizar("parentescos", id, { activo: false }, director);
    expect(baja.valor?.disponible).toBe(false);
    expect(await catalogos.valores("parentesco")).toHaveLength(10);
    await expect(catalogos.exigirDisponible("parentesco", "tio")).rejects.toThrow(
      "Parentesco no válido. Valores permitidos: Madre,",
    );
    const alta = await service.actualizar("parentescos", id, { activo: true }, director);
    expect(alta.valor?.disponible).toBe(true);
  });

  it("permite conservar el valor que el registro ya tenía", async () => {
    const { service, catalogos } = armar();
    await service.actualizar("parentescos", "parentesco-tio", { activo: false }, director);
    await expect(catalogos.exigirDisponible("parentesco", "tio", "tio")).resolves.toBeDefined();
  });

  it("rechaza la vigencia invertida, también al combinarla con la guardada", async () => {
    const { service } = armar();
    const id = "parentesco-tio";
    await service.actualizar("parentescos", id, { vigenteDesde: "2027-05-01" }, director);
    await expect(
      service.actualizar("parentescos", id, { vigenteHasta: "2027-04-30" }, director),
    ).rejects.toThrow(MENSAJES_TABLAS.VIGENCIA_INVERTIDA);
    // `null` quita la fecha
    const r = await service.actualizar("parentescos", id, { vigenteDesde: null }, director);
    expect(r.valor?.vigenteDesde).toBeNull();
  });

  it("las tablas cerradas no admiten valores nuevos pero sí cambios", async () => {
    const { service } = armar();
    await expect(
      service.crear("condicion-docente", { nombre: "Auxiliar" }, director),
    ).rejects.toThrow(MENSAJES_TABLAS.TABLA_CERRADA);
    await expect(
      service.actualizar(
        "condicion-docente",
        "condicion_docente-nombrado",
        { nombre: "Nombrado(a)" },
        director,
      ),
    ).resolves.toBeDefined();
  });

  it("conserva al menos un valor disponible", async () => {
    const { service } = armar();
    const baja = (codigo: string, dto: object) =>
      service.actualizar("gravedad-faltas", `gravedad_falta-${codigo}`, dto, director);
    await baja("leve", { activo: false });
    await baja("grave", { activo: false });
    await expect(baja("muy_grave", { activo: false })).rejects.toThrow(
      MENSAJES_TABLAS.ULTIMA_OPCION,
    );
    await expect(baja("muy_grave", { vigenteHasta: "2000-01-01" })).rejects.toThrow(
      MENSAJES_TABLAS.ULTIMA_OPCION,
    );
  });

  it("el tipo de evento nuevo guarda si suspende clases", async () => {
    const { service } = armar();
    const r = await service.crear("tipos-evento", { nombre: "Simulacro" }, director);
    expect(r.valor?.suspendeClases).toBe(false);
  });

  it("un rol con la opción pero fuera de la variable solo consulta", async () => {
    const { service, repo } = armar();
    expect((await service.consultar("parentescos", secretaria)).puedeEditar).toBe(false);
    await expect(service.crear("parentescos", { nombre: "Otra" }, secretaria)).rejects.toThrow(
      MENSAJES_TABLAS.SIN_PERMISO,
    );
    expect(repo.insertar).not.toHaveBeenCalled();
  });

  it("sin la opción de menú no se ve la tabla", async () => {
    const { service } = armar({ tieneMenu: false });
    await expect(service.consultar("parentescos", secretaria)).rejects.toThrow(
      MENSAJES_TABLAS.SIN_OPCION,
    );
  });

  it("una tabla que no existe responde que no existe", async () => {
    const { service } = armar();
    await expect(service.consultar("otra", director)).rejects.toThrow(
      MENSAJES_TABLAS.TABLA_NO_ENCONTRADA,
    );
  });
});

describe("RF-026: disponibilidad y código", () => {
  const base = { activo: true, vigenteDesde: null, vigenteHasta: null };

  it("incluye los extremos de la vigencia", () => {
    const v = { ...base, vigenteDesde: "2027-03-01", vigenteHasta: "2027-03-31" };
    expect(estaDisponible(v, "2027-02-28")).toBe(false);
    expect(estaDisponible(v, "2027-03-01")).toBe(true);
    expect(estaDisponible(v, "2027-03-31")).toBe(true);
    expect(estaDisponible(v, "2027-04-01")).toBe(false);
    expect(estaDisponible({ ...base, activo: false }, "2027-03-01")).toBe(false);
  });

  it("deriva un código corto y sin repetir", () => {
    expect(codigoDesdeNombre("Comisión de servicio", [])).toBe("comision_de_servicio");
    expect(codigoDesdeNombre("Padre", ["padre", "padre_2"])).toBe("padre_3");
    const largo = codigoDesdeNombre("Caso fortuito o de fuerza mayor", []);
    expect(largo.length).toBeLessThanOrEqual(20);
    expect(largo.endsWith("_")).toBe(false);
    expect(codigoDesdeNombre("¿?", [])).toBe("valor");
  });
});
