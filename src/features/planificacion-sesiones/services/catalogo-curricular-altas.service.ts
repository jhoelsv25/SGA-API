import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../../common/services/audit.service";
import { MENSAJES_TABLAS } from "../../catalogos/constants";
import { nombreComparable } from "../../catalogos/utils";
import { MENSAJES_PLANIFICACION, TABLA_DE_NIVEL } from "../constants";
import type { CrearCompetenciaDto } from "../dto";
import type { ActorPlanificacion, NivelCurricular, NuevoElementoCurricular } from "../interfaces";
import { CatalogoCurricularAltasRepository } from "../repositories";

/** Alta y baja de competencias, capacidades, enfoques y valores (RF-026, HU3). */
@Injectable()
export class CatalogoCurricularAltasService {
  constructor(
    private readonly repository: CatalogoCurricularAltasRepository,
    private readonly auditService: AuditService,
  ) {}

  async crearCompetencia(dto: CrearCompetenciaDto, actor: ActorPlanificacion) {
    // Sin área, la competencia es transversal
    const areaId = dto.areaCodigo ? await this.repository.areaId(dto.areaCodigo) : null;
    if (dto.areaCodigo && !areaId) {
      throw new BadRequestException(MENSAJES_PLANIFICACION.AREA_NO_ENCONTRADA);
    }
    return await this.crear({ nivel: "competencia", nombre: dto.nombre, areaId }, actor);
  }

  crearEnfoque(nombre: string, actor: ActorPlanificacion) {
    return this.crear({ nivel: "enfoque", nombre }, actor);
  }

  /** Capacidad de una competencia o valor de un enfoque. */
  async crearHijo(
    nivel: "capacidad" | "valor",
    padreId: string,
    nombre: string,
    actor: ActorPlanificacion,
  ) {
    await this.exigir(nivel === "capacidad" ? "competencia" : "enfoque", padreId);
    return await this.crear({ nivel, padreId, nombre }, actor);
  }

  /** Las sesiones ya planificadas conservan su texto. */
  async cambiarActivo(
    nivel: NivelCurricular,
    id: string,
    activo: boolean,
    actor: ActorPlanificacion,
  ) {
    const actual = await this.exigir(nivel, id);
    await this.repository.cambiarActivo(nivel, id, activo);
    await this.auditService.log({
      usuarioId: actor.id,
      accion: "actualizar",
      tabla: TABLA_DE_NIVEL[nivel],
      registroId: id,
      valorNuevo: { activo },
      valorAnterior: { nombre: actual.nombre, activo: actual.activo },
    });
    return { mensaje: MENSAJES_TABLAS.ACTUALIZADO, id };
  }

  private async crear(datos: NuevoElementoCurricular, actor: ActorPlanificacion) {
    const nuevo = { ...datos, nombre: datos.nombre.trim() };
    const usados = (await this.repository.nombres(nuevo)).map(nombreComparable);
    if (usados.includes(nombreComparable(nuevo.nombre))) {
      throw new ConflictException(MENSAJES_TABLAS.NOMBRE_REPETIDO);
    }
    const id = await this.repository.insertar(nuevo);
    await this.auditService.log({
      usuarioId: actor.id,
      accion: "crear",
      tabla: TABLA_DE_NIVEL[nuevo.nivel],
      registroId: id,
      valorNuevo: { ...nuevo },
      valorAnterior: null,
    });
    return { mensaje: MENSAJES_TABLAS.CREADO, id };
  }

  private async exigir(nivel: NivelCurricular, id: string) {
    const actual = await this.repository.elemento(nivel, id);
    if (!actual) throw new NotFoundException(MENSAJES_TABLAS.VALOR_NO_ENCONTRADO);
    return actual;
  }
}
