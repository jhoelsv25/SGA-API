import { Inject, Injectable, Logger, type OnModuleInit } from "@nestjs/common";
import { and, eq, like } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import { roles, variablesSistema } from "../../core/database/schema";
import { CATALOGO_PERMISOS } from "./permisos.catalogo";
import {
  type CodigoPermiso,
  guardarConfigurados,
  PREFIJO_PERMISO,
  tienePermiso,
} from "./permisos.registro";

const VIGENCIA_MS = 15_000;

@Injectable()
export class PermisosService implements OnModuleInit {
  private readonly logger = new Logger(PermisosService.name);
  private leidoEn = 0;

  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async onModuleInit(): Promise<void> {
    await this.refrescar();
  }

  /** Vuelve a leer las variables si lo guardado ya venció. */
  async refrescarSiVence(): Promise<void> {
    if (Date.now() - this.leidoEn >= VIGENCIA_MS) await this.refrescar();
  }

  async refrescar(): Promise<void> {
    this.leidoEn = Date.now();
    try {
      const filas = await this.db
        .select({ codigo: variablesSistema.codigo, valor: variablesSistema.valor })
        .from(variablesSistema)
        .where(
          and(
            eq(variablesSistema.vigente, true),
            like(variablesSistema.codigo, `${PREFIJO_PERMISO}%`),
          ),
        );
      guardarConfigurados(new Map(filas.map((f) => [f.codigo, f.valor])));
    } catch (error) {
      // Se sigue con lo último leído: un fallo de la base no debe cambiar quién puede qué
      this.logger.error("No se pudieron leer los permisos", error as Error);
    }
  }

  async nombresDeRoles(): Promise<string[]> {
    const filas = await this.db.select({ nombre: roles.nombre }).from(roles);
    return filas.map((f) => f.nombre);
  }

  /** Permisos del rol con el que se está trabajando; la pantalla los usa para sus botones. */
  async delRol(rol: string): Promise<CodigoPermiso[]> {
    await this.refrescarSiVence();
    return (Object.keys(CATALOGO_PERMISOS) as CodigoPermiso[]).filter((codigo) =>
      tienePermiso(codigo, rol),
    );
  }
}
