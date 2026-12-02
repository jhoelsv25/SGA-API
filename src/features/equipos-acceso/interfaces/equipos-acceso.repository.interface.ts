import { EstadoEquipoAcceso } from "../constants";
import { EquipoAccesoResponseDto } from "../dto";

export interface ResolucionEquipoAcceso {
  estado: EstadoEquipoAcceso;
  resueltoPor: string;
  motivo: string | null;
  vigenteHasta: string | null;
}

export interface UsuarioCuentaEquipo {
  id: string;
  estado: string;
  eliminado: boolean;
}

export interface EquipoDeUsuario {
  id: string;
  estado: EstadoEquipoAcceso;
  vigenteHasta: string | null;
}

export interface IEquiposAccesoRepository {
  findAll(estado?: EstadoEquipoAcceso, plataforma?: number): Promise<EquipoAccesoResponseDto[]>;
  findUsuarioPorCuenta(cuenta: string): Promise<UsuarioCuentaEquipo | null>;
  findPorUsuarioYHash(usuarioId: string, equipoHash: string): Promise<EquipoDeUsuario | null>;
  /** Crea la solicitud pendiente; si ya existe (cuenta + equipo) devuelve la existente sin tocarla. */
  crearSolicitud(datos: {
    usuarioId: string;
    equipoHash: string;
    nombre: string;
    plataforma: number;
    ip?: string;
  }): Promise<{ equipo: EquipoDeUsuario; creada: boolean }>;
  registrarUltimoAcceso(id: string): Promise<void>;
  findById(id: string): Promise<EquipoAccesoResponseDto | null>;
  resolver(id: string, resolucion: ResolucionEquipoAcceso): Promise<EquipoAccesoResponseDto>;
}
