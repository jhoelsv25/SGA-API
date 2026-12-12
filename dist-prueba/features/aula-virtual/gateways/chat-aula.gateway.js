"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChatAulaGateway", {
    enumerable: true,
    get: function() {
        return ChatAulaGateway;
    }
});
const _common = require("@nestjs/common");
const _jwt = require("@nestjs/jwt");
const _websockets = require("@nestjs/websockets");
const _socketio = require("socket.io");
const _config = require("@nestjs/config");
const _authrepository = require("../../auth/repositories/auth.repository");
const _jwtsecretutil = require("../../auth/utils/jwt-secret.util");
const _utils = require("../../../common/utils");
const _constants = require("../constants");
const _repositories = require("../repositories");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ChatAulaGateway = class ChatAulaGateway {
    /**
   * La autenticación corre antes de aceptar la conexión: así el cliente puede pedir la sala
   * apenas se conecta.
   */ afterInit(server) {
        server.use((client, next)=>{
            this.autenticar(client).then(()=>next(), (error)=>{
                this.logger.warn(`Conexión rechazada en /chat-aula: ${error.message}`);
                next(new Error("No autorizado"));
            });
        });
    }
    async autenticar(client) {
        const token = this.extraerToken(client);
        if (!token) throw new Error("sin token");
        const secret = (0, _jwtsecretutil.getJwtSecret)(this.configService);
        const payload = await this.jwtService.verifyAsync(token, {
            secret
        });
        if (await this.authRepository.isSessionClosed((0, _utils.hashSha256)(token))) {
            throw new Error("la sesión fue cerrada");
        }
        const user = await this.authRepository.findUserById(payload.sub);
        if (!user || user.estado !== "activo" || user.eliminadoEn !== null) {
            throw new Error("usuario inactivo");
        }
        const roles = await this.authRepository.findUserRoles(user.id);
        const activeRole = roles.find((r)=>r.rolId === payload.roleId);
        client.data.user = {
            id: user.id,
            username: user.nombreUsuario,
            roleId: payload.roleId,
            role: activeRole?.nombre ?? payload.role,
            personaId: user.personaId
        };
    }
    handleDisconnect(client) {
        this.logger.log(`Cliente desconectado de /chat-aula: ${client.id}`);
    }
    async handleUnirseSala(client, data) {
        const user = client.data.user;
        if (!user || !data?.cursoSeccionId) {
            return {
                ok: false,
                mensaje: "No autorizado o curso inválido"
            };
        }
        const curso = await this.aulaRepository.findCurso(data.cursoSeccionId);
        if (!curso) {
            return {
                ok: false,
                mensaje: "Curso no encontrado"
            };
        }
        let tieneAcceso = this.esDirectivo(user.role);
        if (!tieneAcceso && curso.docenteId) {
            const docenteId = await this.aulaRepository.findDocenteIdPorPersona(user.personaId);
            tieneAcceso = docenteId === curso.docenteId;
        }
        if (!tieneAcceso) {
            const matricula = await this.aulaRepository.obtenerMatriculaActivaEstudiante(user.personaId, curso.seccionId);
            tieneAcceso = Boolean(matricula);
        }
        if (!tieneAcceso) {
            return {
                ok: false,
                mensaje: "No participa en esta aula virtual."
            };
        }
        // Unirse a la sala del curso
        const roomName = `curso_${data.cursoSeccionId}`;
        await client.join(roomName);
        this.logger.log(`Usuario ${user.username} se unió a sala ${roomName}`);
        return {
            ok: true,
            sala: data.cursoSeccionId
        };
    }
    async handleSalirSala(client, data) {
        if (data?.cursoSeccionId) {
            const roomName = `curso_${data.cursoSeccionId}`;
            await client.leave(roomName);
        }
        return {
            ok: true
        };
    }
    /**
   * Emite un mensaje nuevo a quienes siguen participando del curso; quien dejó de hacerlo
   * (por ejemplo, un estudiante retirado) sale de la sala.
   */ async emitirNuevoMensaje(cursoSeccionId, mensaje) {
        if (!this.server) return;
        const roomName = `curso_${cursoSeccionId}`;
        try {
            const conectados = await this.server.in(roomName).fetchSockets();
            if (conectados.length === 0) return;
            const curso = await this.aulaRepository.findCurso(cursoSeccionId);
            if (!curso) return;
            const [estudiantes, docente] = await Promise.all([
                this.aulaRepository.usuariosConMatriculaActiva(curso.seccionId),
                this.aulaRepository.obtenerDocenteUsuarioId(cursoSeccionId)
            ]);
            const participantes = new Set([
                ...estudiantes,
                docente
            ]);
            for (const socket of conectados){
                const user = socket.data.user;
                if (user && (participantes.has(user.id) || this.esDirectivo(user.role))) {
                    socket.emit("chat:nuevo_mensaje", mensaje);
                } else {
                    socket.leave(roomName);
                }
            }
        } catch (error) {
            this.logger.error(`No se pudo emitir a ${roomName}: ${error.message}`);
        }
    }
    esDirectivo(rol) {
        return _constants.ROLES_SEGUIMIENTO_MATERIALES.includes(rol);
    }
    /**
   * Emite evento de moderación (ocultado o restaurado) a todos los usuarios de la sala.
   */ emitirMensajeModerado(cursoSeccionId, mensajeId, vigente) {
        if (!this.server) return;
        const roomName = `curso_${cursoSeccionId}`;
        this.server.to(roomName).emit("chat:mensaje_moderado", {
            id: mensajeId,
            vigente
        });
        this.logger.log(`Evento moderación emitido a ${roomName}: mensaje ${mensajeId} vigente=${vigente}`);
    }
    /**
   * Emite eventos del muro (nueva publicación, edición, comentario o moderación)
   * a todos los usuarios conectados a la sala del curso.
   */ emitirEventoMuro(cursoSeccionId, evento, payload) {
        if (!this.server) return;
        const roomName = `curso_${cursoSeccionId}`;
        this.server.to(roomName).emit(evento, {
            cursoSeccionId,
            ...payload
        });
    }
    extraerToken(client) {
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
            const cookies = cookieHeader.split(";").map((c)=>c.trim());
            for (const cookie of cookies){
                if (cookie.startsWith("access_token=")) {
                    return decodeURIComponent(cookie.substring("access_token=".length));
                }
            }
        }
        return null;
    }
    constructor(jwtService, configService, authRepository, aulaRepository){
        this.jwtService = jwtService;
        this.configService = configService;
        this.authRepository = authRepository;
        this.aulaRepository = aulaRepository;
        this.logger = new _common.Logger(ChatAulaGateway.name);
    }
};
_ts_decorate([
    (0, _websockets.WebSocketServer)(),
    _ts_metadata("design:type", typeof _socketio.Server === "undefined" ? Object : _socketio.Server)
], ChatAulaGateway.prototype, "server", void 0);
_ts_decorate([
    (0, _websockets.SubscribeMessage)("unirse_sala"),
    _ts_param(0, (0, _websockets.ConnectedSocket)()),
    _ts_param(1, (0, _websockets.MessageBody)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ChatSocket === "undefined" ? Object : ChatSocket,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ChatAulaGateway.prototype, "handleUnirseSala", null);
_ts_decorate([
    (0, _websockets.SubscribeMessage)("salir_sala"),
    _ts_param(0, (0, _websockets.ConnectedSocket)()),
    _ts_param(1, (0, _websockets.MessageBody)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _socketio.Socket === "undefined" ? Object : _socketio.Socket,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], ChatAulaGateway.prototype, "handleSalirSala", null);
ChatAulaGateway = _ts_decorate([
    (0, _websockets.WebSocketGateway)({
        namespace: "/chat-aula",
        cors: {
            origin: (origin, callback)=>{
                // Permitir conexiones desde cualquier origen configurado (local / frontend)
                callback(null, true);
            },
            credentials: true
        }
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _jwt.JwtService === "undefined" ? Object : _jwt.JwtService,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _authrepository.AuthRepository === "undefined" ? Object : _authrepository.AuthRepository,
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository
    ])
], ChatAulaGateway);

//# sourceMappingURL=chat-aula.gateway.js.map