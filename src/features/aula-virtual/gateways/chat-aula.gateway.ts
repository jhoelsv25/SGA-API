import { Logger } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { ConfigService } from "@nestjs/config";
import type { AuthenticatedUser, JwtPayload } from "../../auth/interfaces/jwt-payload.interface";
import { AuthRepository } from "../../auth/repositories/auth.repository";
import { getJwtSecret } from "../../auth/utils/jwt-secret.util";
import { hashSha256 } from "../../../common/utils";
import { ROLES_SEGUIMIENTO_MATERIALES } from "../constants";
import type { MensajeChatFila } from "../interfaces";
import { AulaVirtualRepository } from "../repositories";

interface SocketData {
  user?: AuthenticatedUser;
}

type ChatSocket = Socket<
  Record<string, never>,
  Record<string, never>,
  Record<string, never>,
  SocketData
>;

@WebSocketGateway({
  namespace: "/chat-aula",
  cors: {
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      // Permitir conexiones desde cualquier origen configurado (local / frontend)
      callback(null, true);
    },
    credentials: true,
  },
})
export class ChatAulaGateway implements OnGatewayInit, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(ChatAulaGateway.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly authRepository: AuthRepository,
    private readonly aulaRepository: AulaVirtualRepository,
  ) {}

  /**
   * La autenticación corre antes de aceptar la conexión: así el cliente puede pedir la sala
   * apenas se conecta.
   */
  afterInit(server: Server): void {
    server.use((client, next) => {
      this.autenticar(client as ChatSocket).then(
        () => next(),
        (error: Error) => {
          this.logger.warn(`Conexión rechazada en /chat-aula: ${error.message}`);
          next(new Error("No autorizado"));
        },
      );
    });
  }

  private async autenticar(client: ChatSocket): Promise<void> {
    const token = this.extraerToken(client);
    if (!token) throw new Error("sin token");

    const secret = getJwtSecret(this.configService);
    const payload = await this.jwtService.verifyAsync<JwtPayload>(token, { secret });
    if (await this.authRepository.isSessionClosed(hashSha256(token))) {
      throw new Error("la sesión fue cerrada");
    }
    const user = await this.authRepository.findUserById(payload.sub);
    if (!user || user.estado !== "activo" || user.eliminadoEn !== null) {
      throw new Error("usuario inactivo");
    }

    const roles = await this.authRepository.findUserRoles(user.id);
    const activeRole = roles.find((r) => r.rolId === payload.roleId);
    client.data.user = {
      id: user.id,
      username: user.nombreUsuario,
      roleId: payload.roleId,
      role: activeRole?.nombre ?? payload.role,
      personaId: user.personaId,
    };
  }

  handleDisconnect(client: ChatSocket) {
    this.logger.log(`Cliente desconectado de /chat-aula: ${client.id}`);
  }

  @SubscribeMessage("unirse_sala")
  async handleUnirseSala(
    @ConnectedSocket() client: ChatSocket,
    @MessageBody() data: { cursoSeccionId: string },
  ) {
    const user = client.data.user;
    if (!user || !data?.cursoSeccionId) {
      return { ok: false, mensaje: "No autorizado o curso inválido" };
    }

    const curso = await this.aulaRepository.findCurso(data.cursoSeccionId);
    if (!curso) {
      return { ok: false, mensaje: "Curso no encontrado" };
    }

    let tieneAcceso = this.esDirectivo(user.role);
    if (!tieneAcceso && curso.docenteId) {
      const docenteId = await this.aulaRepository.findDocenteIdPorPersona(user.personaId);
      tieneAcceso = docenteId === curso.docenteId;
    }
    if (!tieneAcceso) {
      const matricula = await this.aulaRepository.obtenerMatriculaActivaEstudiante(
        user.personaId,
        curso.seccionId,
      );
      tieneAcceso = Boolean(matricula);
    }
    if (!tieneAcceso) {
      return { ok: false, mensaje: "No participa en esta aula virtual." };
    }

    // Unirse a la sala del curso
    const roomName = `curso_${data.cursoSeccionId}`;
    await client.join(roomName);
    this.logger.log(`Usuario ${user.username} se unió a sala ${roomName}`);

    return { ok: true, sala: data.cursoSeccionId };
  }

  @SubscribeMessage("salir_sala")
  async handleSalirSala(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { cursoSeccionId: string },
  ) {
    if (data?.cursoSeccionId) {
      const roomName = `curso_${data.cursoSeccionId}`;
      await client.leave(roomName);
    }
    return { ok: true };
  }

  /**
   * Emite un mensaje nuevo a quienes siguen participando del curso; quien dejó de hacerlo
   * (por ejemplo, un estudiante retirado) sale de la sala.
   */
  async emitirNuevoMensaje(cursoSeccionId: string, mensaje: MensajeChatFila): Promise<void> {
    if (!this.server) return;
    const roomName = `curso_${cursoSeccionId}`;
    try {
      const conectados = await this.server.in(roomName).fetchSockets();
      if (conectados.length === 0) return;
      const curso = await this.aulaRepository.findCurso(cursoSeccionId);
      if (!curso) return;
      const [estudiantes, docente] = await Promise.all([
        this.aulaRepository.usuariosConMatriculaActiva(curso.seccionId),
        this.aulaRepository.obtenerDocenteUsuarioId(cursoSeccionId),
      ]);
      const participantes = new Set([...estudiantes, docente]);
      for (const socket of conectados) {
        const user = (socket.data as SocketData).user;
        if (user && (participantes.has(user.id) || this.esDirectivo(user.role))) {
          socket.emit("chat:nuevo_mensaje", mensaje);
        } else {
          socket.leave(roomName);
        }
      }
    } catch (error) {
      this.logger.error(`No se pudo emitir a ${roomName}: ${(error as Error).message}`);
    }
  }

  private esDirectivo(rol: string): boolean {
    return (ROLES_SEGUIMIENTO_MATERIALES as readonly string[]).includes(rol);
  }

  /**
   * Emite evento de moderación (ocultado o restaurado) a todos los usuarios de la sala.
   */
  emitirMensajeModerado(cursoSeccionId: string, mensajeId: string, vigente: boolean) {
    if (!this.server) return;
    const roomName = `curso_${cursoSeccionId}`;
    this.server.to(roomName).emit("chat:mensaje_moderado", { id: mensajeId, vigente });
    this.logger.log(
      `Evento moderación emitido a ${roomName}: mensaje ${mensajeId} vigente=${vigente}`,
    );
  }

  /**
   * Emite eventos del muro (nueva publicación, edición, comentario o moderación)
   * a todos los usuarios conectados a la sala del curso.
   */
  emitirEventoMuro(
    cursoSeccionId: string,
    evento:
      | "muro:publicacion_creada"
      | "muro:publicacion_actualizada"
      | "muro:comentario_creado"
      | "muro:moderado",
    payload: Record<string, unknown>,
  ): void {
    if (!this.server) return;
    const roomName = `curso_${cursoSeccionId}`;
    this.server.to(roomName).emit(evento, { cursoSeccionId, ...payload });
  }

  private extraerToken(client: Socket): string | null {
    // 1. Auth payload del handshake (socket.io auth: { token })
    if (client.handshake.auth?.token) {
      return String(client.handshake.auth.token);
    }

    // 2. Authorization header: "Bearer <token>"
    const authHeader = client.handshake.headers?.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      return authHeader.substring(7);
    }

    // 3. Cookie "access_token"
    const cookieHeader = client.handshake.headers?.cookie;
    if (cookieHeader) {
      const cookies = cookieHeader.split(";").map((c) => c.trim());
      for (const cookie of cookies) {
        if (cookie.startsWith("access_token=")) {
          return decodeURIComponent(cookie.substring("access_token=".length));
        }
      }
    }

    return null;
  }
}
