import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { fechaHoyLima } from "../../common/utils/fecha-lima.util";
import {
  MENSAJES_TABLAS,
  TABLAS_SISTEMA,
  type ClaveTabla,
  type DefinicionTabla,
} from "./constants";
import { CatalogosRepository, type ValorTabla } from "./repositories";
import { estaDisponible } from "./utils";

export type ValorDeLista = ValorTabla & { disponible: boolean };

/** Lectura de las tablas del sistema para los formularios y validaciones (RF-026, HU2). */
@Injectable()
export class CatalogosService {
  constructor(private readonly repository: CatalogosRepository) {}

  definicion(clave: string): DefinicionTabla {
    const tabla = TABLAS_SISTEMA.find((t) => t.clave === clave);
    if (!tabla) throw new NotFoundException(MENSAJES_TABLAS.TABLA_NO_ENCONTRADA);
    return tabla;
  }

  /** Todos los valores, también los dados de baja: hacen falta para mostrar lo ya registrado. */
  async valores(clave: string): Promise<ValorDeLista[]> {
    const hoy = fechaHoyLima();
    const valores = await this.repository.listar(this.definicion(clave));
    return valores.map((v) => ({ ...v, disponible: estaDisponible(v, hoy) }));
  }

  /**
   * Rechaza un valor que no se pueda elegir hoy. `anterior` es el que ya tenía el registro:
   * conservarlo siempre se permite, aunque esté dado de baja.
   */
  async exigirDisponible(
    clave: ClaveTabla,
    codigo: string,
    anterior?: string | null,
  ): Promise<ValorDeLista | undefined> {
    const valores = await this.valores(clave);
    const valor = valores.find((v) => v.codigo === codigo);
    if (valor?.disponible || (anterior && codigo === anterior)) return valor;
    throw new BadRequestException(
      MENSAJES_TABLAS.NO_DISPONIBLE(
        this.definicion(clave).dato,
        valores.filter((v) => v.disponible).map((v) => v.nombre),
      ),
    );
  }
}
