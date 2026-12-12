"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TablasSistemaService", {
    enumerable: true,
    get: function() {
        return TablasSistemaService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _rolmenusservice = require("../../common/services/rol-menus.service");
const _fechalimautil = require("../../common/utils/fecha-lima.util");
const _catalogosservice = require("./catalogos.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _utils = require("./utils");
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
let TablasSistemaService = class TablasSistemaService {
    async consultar(slug, usuario) {
        const tabla = await this.tablaDe(slug, usuario);
        const [valores, puedeEditar] = await Promise.all([
            this.catalogos.valores(tabla.clave),
            this.puedeEditar(usuario)
        ]);
        return {
            clave: tabla.clave,
            nombre: tabla.nombre,
            nota: tabla.nota ?? null,
            admiteNuevos: tabla.admiteNuevos,
            conSuspension: Boolean(tabla.conSuspension),
            puedeEditar,
            valores
        };
    }
    async crear(slug, dto, usuario, ip) {
        const tabla = await this.tablaEditable(slug, usuario);
        if (!tabla.admiteNuevos) throw new _common.ConflictException(_constants.MENSAJES_TABLAS.TABLA_CERRADA);
        const valores = await this.catalogos.valores(tabla.clave);
        const datos = {
            nombre: dto.nombre,
            orden: dto.orden ?? Math.max(0, ...valores.map((v)=>v.orden)) + 1,
            vigenteDesde: dto.vigenteDesde ?? null,
            vigenteHasta: dto.vigenteHasta ?? null,
            activo: dto.activo ?? true,
            suspendeClases: tabla.conSuspension ? dto.suspendeClases ?? false : null
        };
        this.validar(datos, valores);
        const codigo = (0, _utils.codigoDesdeNombre)(datos.nombre, valores.map((v)=>v.codigo));
        const id = await this.repository.insertar(tabla, codigo, datos);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "crear",
            tabla: nombreFisico(tabla),
            registroId: id,
            valorAnterior: null,
            valorNuevo: {
                lista: tabla.clave,
                codigo,
                ...datos
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.MENSAJES_TABLAS.CREADO,
            valor: await this.valor(tabla, id)
        };
    }
    async actualizar(slug, id, dto, usuario, ip) {
        const tabla = await this.tablaEditable(slug, usuario);
        const valores = await this.catalogos.valores(tabla.clave);
        const actual = valores.find((v)=>v.id === id);
        if (!actual) throw new _common.NotFoundException(_constants.MENSAJES_TABLAS.VALOR_NO_ENCONTRADO);
        const datos = {
            nombre: dto.nombre ?? actual.nombre,
            orden: dto.orden ?? actual.orden,
            // `null` borra la fecha; si no se envía, se conserva
            vigenteDesde: dto.vigenteDesde === undefined ? actual.vigenteDesde : dto.vigenteDesde,
            vigenteHasta: dto.vigenteHasta === undefined ? actual.vigenteHasta : dto.vigenteHasta,
            activo: dto.activo ?? actual.activo,
            suspendeClases: tabla.conSuspension ? dto.suspendeClases ?? actual.suspendeClases : null
        };
        const otros = valores.filter((v)=>v.id !== id);
        this.validar(datos, otros);
        if (actual.disponible && !(0, _utils.estaDisponible)(datos, (0, _fechalimautil.fechaHoyLima)()) && !otros.some((v)=>v.disponible)) {
            throw new _common.ConflictException(_constants.MENSAJES_TABLAS.ULTIMA_OPCION);
        }
        await this.repository.actualizar(tabla, id, datos);
        const { disponible: _, id: __, codigo, ...anterior } = actual;
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: nombreFisico(tabla),
            registroId: id,
            valorAnterior: {
                lista: tabla.clave,
                codigo,
                ...anterior
            },
            valorNuevo: {
                lista: tabla.clave,
                codigo,
                ...datos
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.MENSAJES_TABLAS.ACTUALIZADO,
            valor: await this.valor(tabla, id)
        };
    }
    validar(datos, otros) {
        if (datos.vigenteDesde && datos.vigenteHasta && datos.vigenteHasta < datos.vigenteDesde) {
            throw new _common.BadRequestException(_constants.MENSAJES_TABLAS.VIGENCIA_INVERTIDA);
        }
        const buscado = (0, _utils.nombreComparable)(datos.nombre);
        if (otros.some((v)=>(0, _utils.nombreComparable)(v.nombre) === buscado)) {
            throw new _common.ConflictException(_constants.MENSAJES_TABLAS.NOMBRE_REPETIDO);
        }
    }
    async valor(tabla, id) {
        return (await this.catalogos.valores(tabla.clave)).find((v)=>v.id === id);
    }
    /** La tabla de la ruta, solo si el rol tiene su opción de menú. */ async tablaDe(slug, usuario) {
        const tabla = _constants.TABLAS_SISTEMA.find((t)=>t.slug === slug);
        if (!tabla) throw new _common.NotFoundException(_constants.MENSAJES_TABLAS.TABLA_NO_ENCONTRADA);
        const permitido = usuario.role === "Administrador" || await this.rolMenus.tieneMenu(usuario.roleId, (0, _constants.rutaDeTabla)(slug));
        if (!permitido) throw new _common.ForbiddenException(_constants.MENSAJES_TABLAS.SIN_OPCION);
        return tabla;
    }
    async tablaEditable(slug, usuario) {
        const tabla = await this.tablaDe(slug, usuario);
        if (!await this.puedeEditar(usuario)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_TABLAS.SIN_PERMISO);
        }
        return tabla;
    }
    async puedeEditar(usuario) {
        const roles = await this.repository.rolesQueAdministran(_constants.VARIABLE_ROLES_TABLAS);
        return roles.includes(usuario.role);
    }
    constructor(repository, catalogos, rolMenus, auditService){
        this.repository = repository;
        this.catalogos = catalogos;
        this.rolMenus = rolMenus;
        this.auditService = auditService;
    }
};
TablasSistemaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CatalogosRepository === "undefined" ? Object : _repositories.CatalogosRepository,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService,
        typeof _rolmenusservice.RolMenusService === "undefined" ? Object : _rolmenusservice.RolMenusService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], TablasSistemaService);
const nombreFisico = (tabla)=>tabla.almacen === "sesion" ? "catalogo_sesion_opciones" : "valores_catalogo";

//# sourceMappingURL=tablas-sistema.service.js.map