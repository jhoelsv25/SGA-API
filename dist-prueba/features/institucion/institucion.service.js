"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstitucionService", {
    enumerable: true,
    get: function() {
        return InstitucionService;
    }
});
const _fs = /*#__PURE__*/ _interop_require_wildcard(require("fs"));
const _path = /*#__PURE__*/ _interop_require_wildcard(require("path"));
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _institucionrepository = require("./repositories/institucion.repository");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let InstitucionService = class InstitucionService {
    async get() {
        const inst = await this.institucionRepository.get();
        if (!inst) {
            throw new _common.NotFoundException("No se encontraron datos de la institución educativa.");
        }
        return inst;
    }
    async update(dto, actorId, ip) {
        const current = await this.get();
        const mergedDto = {
            nombre: dto.nombre ?? current.nombre,
            codigoModular: dto.codigoModular ?? current.codigoModular,
            codigoLocal: dto.codigoLocal !== undefined ? dto.codigoLocal : current.codigoLocal,
            tipoGestion: dto.tipoGestion ?? current.tipoGestion,
            ugel: dto.ugel !== undefined ? dto.ugel : dto.ugelDre !== undefined ? dto.ugelDre : current.ugel,
            dre: dto.dre !== undefined ? dto.dre : current.dre,
            director: dto.director !== undefined ? dto.director : current.director,
            direccion: dto.direccion ?? current.direccion,
            distrito: dto.distrito !== undefined ? dto.distrito : current.distrito,
            provincia: dto.provincia !== undefined ? dto.provincia : current.provincia,
            departamento: dto.departamento !== undefined ? dto.departamento : current.departamento,
            telefono: dto.telefono !== undefined ? dto.telefono : current.telefono,
            correo: dto.correo !== undefined ? dto.correo : current.correo,
            logoUrl: dto.logoUrl !== undefined ? dto.logoUrl : current.logoUrl
        };
        const updated = await this.institucionRepository.update(mergedDto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "institucion",
            registroId: updated.id,
            valorAnterior: {
                nombre: current.nombre,
                codigoModular: current.codigoModular,
                tipoGestion: current.tipoGestion,
                direccion: current.direccion,
                correo: current.correo
            },
            valorNuevo: {
                nombre: updated.nombre,
                codigoModular: updated.codigoModular,
                tipoGestion: updated.tipoGestion,
                direccion: updated.direccion,
                correo: updated.correo
            },
            direccionIp: ip
        });
        return updated;
    }
    async uploadLogo(file, actorId, ip) {
        if (!file) {
            throw new _common.BadRequestException("Debe seleccionar una imagen para el logo.");
        }
        if (file.size > _constants.MAX_LOGO_SIZE_BYTES) {
            throw new _common.BadRequestException("El logo debe ser una imagen PNG o JPG de hasta 1 MB.");
        }
        const isAllowedMime = _constants.ALLOWED_LOGO_MIME_TYPES.includes(file.mimetype);
        if (!isAllowedMime) {
            throw new _common.BadRequestException("El logo debe ser una imagen PNG o JPG de hasta 1 MB.");
        }
        const current = await this.get();
        // Guardar archivo en disco en /uploads/logos/
        const uploadDir = _path.join(process.cwd(), "uploads", "logos");
        if (!_fs.existsSync(uploadDir)) {
            _fs.mkdirSync(uploadDir, {
                recursive: true
            });
        }
        const ext = _path.extname(file.originalname).toLowerCase() || ".png";
        const fileName = `logo-institucional-${Date.now()}${ext}`;
        const filePath = _path.join(uploadDir, fileName);
        _fs.writeFileSync(filePath, file.buffer);
        const logoUrl = `/uploads/logos/${fileName}`;
        const updated = await this.institucionRepository.updateLogoUrl(logoUrl);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "institucion",
            registroId: updated.id,
            valorAnterior: {
                logoUrl: current.logoUrl
            },
            valorNuevo: {
                logoUrl: updated.logoUrl
            },
            direccionIp: ip
        });
        return updated;
    }
    constructor(institucionRepository, auditService){
        this.institucionRepository = institucionRepository;
        this.auditService = auditService;
    }
};
InstitucionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _institucionrepository.InstitucionRepository === "undefined" ? Object : _institucionrepository.InstitucionRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], InstitucionService);

//# sourceMappingURL=institucion.service.js.map