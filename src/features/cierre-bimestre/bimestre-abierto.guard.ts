import {
  applyDecorators,
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
  UseGuards,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { fechaEnColegio } from "../marcaciones/utils/marcacion-reglas.util";
import { CierreBimestreService, type EntidadConBimestre } from "./cierre-bimestre.service";

export const BIMESTRE_ABIERTO_KEY = "bimestreAbierto";

/** De dónde sale el bimestre que toca la petición. */
export type OrigenBimestre =
  | { entidad: EntidadConBimestre; param: string }
  | { entidad: EntidadConBimestre; body: string }
  | {
      /** Campo del cuerpo con la fecha o el inicio del rango. */
      desde: string;
      hasta?: string;
      /** Sin fecha en el cuerpo, la operación es de hoy. */
      hoySiFalta?: boolean;
    };

const ES_FECHA = /^\d{4}-\d{2}-\d{2}$/;
const ES_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Corre antes de validar la petición: un valor ausente o mal formado se deja pasar para que la
 * validación responda su propio mensaje.
 */
@Injectable()
export class BimestreAbiertoGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly cierre: CierreBimestreService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const origenes =
      this.reflector.get<OrigenBimestre[] | undefined>(
        BIMESTRE_ABIERTO_KEY,
        context.getHandler(),
      ) ?? [];
    const { params = {}, body = {} } = context
      .switchToHttp()
      .getRequest<{ params?: Record<string, unknown>; body?: Record<string, unknown> }>();

    for (const origen of origenes) {
      if ("entidad" in origen) {
        const id = "param" in origen ? params[origen.param] : body[origen.body];
        if (typeof id === "string" && ES_UUID.test(id)) {
          await this.cierre.exigirAbiertoPara(origen.entidad, id);
        }
        continue;
      }
      const fecha = (valor: unknown) =>
        typeof valor === "string" && ES_FECHA.test(valor) ? valor : undefined;
      const hasta = origen.hasta ? fecha(body[origen.hasta]) : undefined;
      const desde =
        fecha(body[origen.desde]) ?? hasta ?? (origen.hoySiFalta ? fechaEnColegio() : undefined);
      if (desde) await this.cierre.exigirAbiertoEntre(desde, hasta ?? desde);
    }
    return true;
  }
}

/** Rechaza la ruta si toca un bimestre cerrado sin autorización del Director. */
export const BimestreAbierto = (...origenes: OrigenBimestre[]) =>
  applyDecorators(SetMetadata(BIMESTRE_ABIERTO_KEY, origenes), UseGuards(BimestreAbiertoGuard));
