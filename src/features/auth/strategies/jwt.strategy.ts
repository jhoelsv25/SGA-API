import { Injectable, Optional, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import type { Request } from "express";
import { ClsService } from "nestjs-cls";
import { ExtractJwt, Strategy } from "passport-jwt";
import { CLAVE_ACTOR_REAL } from "../../../common/utils/actor-real.util";
import { hashSha256 } from "../../../common/utils";
import { CacheService } from "../../../core/cache/cache.service";
import type { UsuarioRolRecord, UsuarioJwtRecord } from "../interfaces/auth-repository.interface";
import type { AuthenticatedUser, JwtPayload } from "../interfaces/jwt-payload.interface";
import { AuthRepository } from "../repositories/auth.repository";
import { claveCacheUsuario } from "../utils/cache-usuario.util";
import { getJwtSecret } from "../utils/jwt-secret.util";

const TTL_JWT_CACHE_SEGUNDOS = 60;
const TTL_REVOCADO_CACHE_SEGUNDOS = 3_600;
const MAXIMO_SESIONES_EN_CACHE = 20;

interface JwtUsuarioCacheado {
  usuario: UsuarioJwtRecord;
  roles: UsuarioRolRecord[];
  /** Sesiones (hash del token) que ya se comprobaron abiertas: otra sesión vuelve a consultar la base. */
  sesiones?: string[];
}

const extraerToken = ExtractJwt.fromExtractors([
  ExtractJwt.fromAuthHeaderAsBearerToken(),
  (request: Request): string | null => {
    const cookies = request?.cookies as Record<string, string | undefined> | undefined;
    return cookies?.access_token ?? null;
  },
]);

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly authRepository: AuthRepository,
    @Optional() private readonly cacheService?: CacheService,
    @Optional() private readonly cls?: ClsService,
  ) {
    super({
      jwtFromRequest: extraerToken,
      ignoreExpiration: false,
      passReqToCallback: true,
      secretOrKey: getJwtSecret(configService),
    });
  }

  async validate(request: Request, payload: JwtPayload): Promise<AuthenticatedUser> {
    const token = extraerToken(request);
    const tokenHash = token ? hashSha256(token) : null;

    if (tokenHash && (await this.cacheService?.get<boolean>(`auth:revoked:${tokenHash}`))) {
      throw new UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
    }

    const claveUsuario = claveCacheUsuario(payload.sub);
    const cacheado = await this.cacheService?.get<JwtUsuarioCacheado>(claveUsuario);
    const comprobada = !tokenHash || cacheado?.sesiones?.includes(tokenHash) === true;

    let usuario: UsuarioJwtRecord | null = comprobada ? (cacheado?.usuario ?? null) : null;
    let roles: UsuarioRolRecord[] = comprobada ? (cacheado?.roles ?? []) : [];

    if (!usuario) {
      if (this.authRepository.validarJwtUsuario) {
        const validacion = await this.authRepository.validarJwtUsuario(payload.sub, tokenHash);
        if (validacion.sesionCerrada) {
          if (tokenHash) {
            await this.cacheService?.set(
              `auth:revoked:${tokenHash}`,
              true,
              TTL_REVOCADO_CACHE_SEGUNDOS,
            );
          }
          throw new UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
        }
        usuario = validacion.usuario;
        roles = validacion.roles;
      } else {
        if (tokenHash && (await this.authRepository.isSessionClosed(tokenHash))) {
          if (tokenHash) {
            await this.cacheService?.set(
              `auth:revoked:${tokenHash}`,
              true,
              TTL_REVOCADO_CACHE_SEGUNDOS,
            );
          }
          throw new UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
        }

        usuario = await this.authRepository.findUserById(payload.sub);
        roles = usuario ? await this.authRepository.findUserRoles(usuario.id) : [];
      }

      if (usuario && usuario.eliminadoEn === null && usuario.estado === "activo") {
        await this.cacheService?.set<JwtUsuarioCacheado>(
          claveUsuario,
          {
            usuario,
            roles,
            sesiones: [...(cacheado?.sesiones ?? []), ...(tokenHash ? [tokenHash] : [])].slice(
              -MAXIMO_SESIONES_EN_CACHE,
            ),
          },
          TTL_JWT_CACHE_SEGUNDOS,
        );
      }
    } else if (tokenHash && !this.cacheService) {
      // Sin Redis se mantiene la validación directa
      if (await this.authRepository.isSessionClosed(tokenHash)) {
        throw new UnauthorizedException("La sesión fue cerrada. Ingrese nuevamente.");
      }
    }

    if (!usuario || usuario.eliminadoEn !== null) {
      throw new UnauthorizedException("Usuario no encontrado o dado de baja");
    }

    if (usuario.estado !== "activo") {
      throw new UnauthorizedException("La cuenta de usuario no se encuentra activa");
    }

    // RF-001 V2: el token lleva el rol activo; debe seguir asignado al usuario.
    // Sin filas en usuario_roles (datos previos a la migración 0002) se usa usuarios.rol_id.
    const activeRole =
      roles.length > 0
        ? roles.find((p) => p.rolId === payload.roleId)
        : payload.roleId === usuario.rolId
          ? { rolId: usuario.rolId, nombre: payload.role }
          : undefined;

    if (!activeRole) {
      throw new UnauthorizedException("Su rol ya no está asignado. Ingrese nuevamente.");
    }

    if (payload.impersonatedBy && this.cls?.isActive()) {
      const { userId, username, role } = payload.impersonatedBy;
      this.cls.set(CLAVE_ACTOR_REAL, { userId, username, role });
    }

    return {
      id: usuario.id,
      username: usuario.nombreUsuario,
      roleId: activeRole.rolId,
      role: activeRole.nombre,
      personaId: usuario.personaId,
      rolPendiente: payload.rolPendiente === true,
      recordar: payload.recordar === true,
      impersonatedBy: payload.impersonatedBy,
    };
  }
}
