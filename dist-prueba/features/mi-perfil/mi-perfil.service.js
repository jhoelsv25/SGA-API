"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MiPerfilService", {
    enumerable: true,
    get: function() {
        return MiPerfilService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _miperfilconstants = require("./mi-perfil.constants");
const _miperfilrepository = require("./mi-perfil.repository");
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
const SECCIONES = Object.keys(_miperfilconstants.VARIABLES_PERFIL);
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let MiPerfilService = class MiPerfilService {
    async camposEditables() {
        const listas = await Promise.all(SECCIONES.map(async (s)=>(await this.variables.getValor(_miperfilconstants.VARIABLES_PERFIL[s], _miperfilconstants.CAMPOS_EDITABLES_INICIALES[s])).split(",").map((c)=>c.trim()).filter((c)=>c in _miperfilconstants.LARGO_CAMPOS[s])));
        return Object.fromEntries(SECCIONES.map((s, i)=>[
                s,
                listas[i]
            ]));
    }
    async obtener(usuario) {
        if (!usuario.personaId) throw new _common.NotFoundException(_miperfilconstants.MENSAJES_PERFIL.SIN_PERSONA);
        const [persona, docente, estudiante, apoderado, cuenta, editable] = await Promise.all([
            this.repository.persona(usuario.personaId),
            this.repository.docente(usuario.personaId),
            this.repository.estudiante(usuario.personaId),
            this.repository.apoderado(usuario.personaId),
            this.repository.cuenta(usuario.id),
            this.camposEditables()
        ]);
        if (!persona) throw new _common.NotFoundException(_miperfilconstants.MENSAJES_PERFIL.SIN_PERSONA);
        return {
            persona,
            fichas: {
                docente,
                estudiante,
                apoderado
            },
            cuenta: cuenta && {
                ...cuenta,
                rol: usuario.role
            },
            editable
        };
    }
    async actualizar(usuario, cambios, ip) {
        if (usuario.impersonatedBy) throw new _common.ForbiddenException(_miperfilconstants.MENSAJES_PERFIL.SIMULACION);
        const actual = await this.obtener(usuario);
        const editable = actual.editable;
        const anterior = {};
        const nuevo = {};
        for (const seccion of SECCIONES){
            const pedidos = cambios[seccion];
            if (!pedidos || Object.keys(pedidos).length === 0) continue;
            if (seccion !== "persona" && !actual.fichas[seccion]) {
                throw new _common.BadRequestException(_miperfilconstants.MENSAJES_PERFIL.SIN_FICHA);
            }
            const validos = {};
            for (const [campo, crudo] of Object.entries(pedidos)){
                if (!editable[seccion].includes(campo)) {
                    throw new _common.BadRequestException(_miperfilconstants.MENSAJES_PERFIL.CAMPO_NO_EDITABLE(campo));
                }
                if (crudo !== null && typeof crudo !== "string") {
                    throw new _common.BadRequestException(_miperfilconstants.MENSAJES_PERFIL.CAMPO_NO_EDITABLE(campo));
                }
                const valor = crudo === null ? null : crudo.trim() || null;
                const largo = _miperfilconstants.LARGO_CAMPOS[seccion][campo];
                if (valor && valor.length > largo) {
                    throw new _common.BadRequestException(_miperfilconstants.MENSAJES_PERFIL.CAMPO_LARGO(campo, largo));
                }
                if (seccion === "persona" && campo === "correo" && valor) {
                    if (!CORREO.test(valor)) throw new _common.BadRequestException(_miperfilconstants.MENSAJES_PERFIL.CORREO_INVALIDO);
                    if (await this.repository.correoDeOtra(valor, usuario.personaId)) {
                        throw new _common.ConflictException(_miperfilconstants.MENSAJES_PERFIL.CORREO_DUPLICADO);
                    }
                }
                const previo = seccion === "persona" ? actual.persona[campo] : (actual.fichas[seccion] ?? {})[campo];
                if ((previo ?? null) !== valor) {
                    validos[campo] = valor;
                    anterior[`${seccion}.${campo}`] = previo ?? null;
                    nuevo[`${seccion}.${campo}`] = valor;
                }
            }
            if (Object.keys(validos).length > 0) {
                await this.repository.actualizar(seccion, usuario.personaId, validos);
            }
        }
        if (Object.keys(nuevo).length > 0) {
            await this.auditService.log({
                usuarioId: usuario.id,
                accion: "actualizar",
                tabla: "personas",
                registroId: usuario.personaId,
                valorAnterior: anterior,
                valorNuevo: {
                    ...nuevo,
                    origen: "mi_perfil"
                },
                direccionIp: ip
            });
        }
        return {
            mensaje: _miperfilconstants.MENSAJES_PERFIL.GUARDADO,
            perfil: await this.obtener(usuario)
        };
    }
    constructor(repository, variables, auditService){
        this.repository = repository;
        this.variables = variables;
        this.auditService = auditService;
    }
};
MiPerfilService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _miperfilrepository.MiPerfilRepository === "undefined" ? Object : _miperfilrepository.MiPerfilRepository,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], MiPerfilService);

//# sourceMappingURL=mi-perfil.service.js.map