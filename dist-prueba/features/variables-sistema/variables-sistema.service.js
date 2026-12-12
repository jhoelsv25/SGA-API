"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VariablesSistemaService", {
    enumerable: true,
    get: function() {
        return VariablesSistemaService;
    }
});
const _common = require("@nestjs/common");
const _permisosregistro = require("../../common/permisos/permisos.registro");
const _permisosservice = require("../../common/permisos/permisos.service");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let VariablesSistemaService = class VariablesSistemaService {
    async listVigentes(modulo) {
        return this.repository.findVigentes(modulo);
    }
    async getByCodigo(codigo) {
        const variable = await this.repository.findByCodigoVigente(codigo);
        if (!variable) {
            throw new _common.NotFoundException(_constants.ERROR_MESSAGES.VARIABLE_NO_ENCONTRADA);
        }
        return variable;
    }
    async isActiva(codigo, defaultValue = true) {
        try {
            const variable = await this.repository.findByCodigoVigente(codigo);
            if (!variable) return defaultValue;
            const normalizado = variable.valor?.trim().toLowerCase();
            return normalizado === "true" || normalizado === "1";
        } catch  {
            return defaultValue;
        }
    }
    async getValor(codigo, defaultValue = "") {
        try {
            const variable = await this.repository.findByCodigoVigente(codigo);
            return variable?.valor ?? defaultValue;
        } catch  {
            return defaultValue;
        }
    }
    async getHistorial(codigo) {
        const variable = await this.repository.findByCodigoVigente(codigo);
        if (!variable) {
            throw new _common.NotFoundException(_constants.ERROR_MESSAGES.VARIABLE_NO_ENCONTRADA);
        }
        return this.repository.findHistorialByCodigo(codigo);
    }
    async update(codigo, dto, actorId, ip) {
        const current = await this.repository.findByCodigoVigente(codigo);
        if (!current) {
            throw new _common.NotFoundException(_constants.ERROR_MESSAGES.VARIABLE_NO_ENCONTRADA);
        }
        if (!current.editable) {
            throw new _common.BadRequestException(_constants.ERROR_MESSAGES.VARIABLE_NO_EDITABLE);
        }
        const motivo = dto.motivoCambio?.trim();
        if (!motivo) {
            throw new _common.BadRequestException(_constants.ERROR_MESSAGES.MOTIVO_REQUERIDO);
        }
        if (dto.valor === undefined || dto.valor === null) {
            throw new _common.BadRequestException("El valor es obligatorio.");
        }
        const valorRaw = dto.valor.trim();
        if (valorRaw === "" && !_constants.VARIABLES_VACIO_PERMITIDO.has(codigo)) {
            throw new _common.BadRequestException("El valor es obligatorio.");
        }
        let valorFinal = valorRaw;
        if (valorRaw !== "") {
            // Validar tipo de dato
            this.validarTipo(current.tipo, valorRaw);
            if (codigo.startsWith(_permisosregistro.PREFIJO_PERMISO) || _constants.VARIABLES_ROL_LISTA.has(codigo)) {
                await this.validarRoles(valorRaw);
            } else if (codigo === _constants.VARIABLE_MOTIVOS_DOCUMENTO) {
                await this.validarCatalogo("motivo_justificacion", valorRaw);
            }
            if (current.tipo === "lista") {
                valorFinal = Array.from(new Set((0, _permisosregistro.separarRoles)(valorRaw))).join(",");
            }
            // Validar rangos numéricos si aplican
            if (current.tipo === "entero" || current.tipo === "decimal") {
                const numValor = Number(valorRaw);
                this.validarRango(current.valorMinimo, current.valorMaximo, numValor);
            }
            // Validar regla especial de pesos de notas (CP-RF004-30)
            if (codigo.startsWith("nota.peso_")) {
                await this.validarPesosNota(codigo, Number(valorRaw));
            }
        }
        // Versionar e insertar registro nuevo
        const created = await this.repository.crearNuevaVersion({
            variableActualId: current.id,
            codigo: current.codigo,
            descripcion: current.descripcion,
            modulo: current.modulo,
            tipo: current.tipo,
            valor: valorFinal,
            unidad: current.unidad,
            valorMinimo: current.valorMinimo,
            valorMaximo: current.valorMaximo,
            editable: current.editable,
            cargaEnAplicacion: current.cargaEnAplicacion,
            motivoCambio: motivo,
            actualizadoPorId: actorId
        });
        // El cambio de un permiso rige de inmediato
        if (codigo.startsWith(_permisosregistro.PREFIJO_PERMISO)) await this.permisos?.refrescar();
        // Registrar en bitácora de auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "variables_sistema",
            registroId: String(created.id),
            valorAnterior: {
                codigo: current.codigo,
                valor: current.valor
            },
            valorNuevo: {
                codigo: created.codigo,
                valor: created.valor,
                motivo: created.motivoCambio
            },
            direccionIp: ip
        });
        return created;
    }
    /** Guarda los cuatro pesos de la nota a la vez; solo versiona los que cambian. */ async actualizarPesosNota(dto, actorId, ip) {
        const motivo = dto.motivoCambio?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants.ERROR_MESSAGES.MOTIVO_REQUERIDO);
        const suma = _constants.TIPOS_PESO_NOTA.reduce((total, tipo)=>total + dto[tipo], 0);
        if (Math.abs(suma - 100) > 0.001) {
            throw new _common.BadRequestException(_constants.ERROR_MESSAGES.PESOS_SUMA_100);
        }
        const cambios = [];
        for (const tipo of _constants.TIPOS_PESO_NOTA){
            const actual = await this.getByCodigo(`${_constants.PREFIJO_PESO_NOTA}${tipo}`);
            if (!actual.editable) throw new _common.BadRequestException(_constants.ERROR_MESSAGES.VARIABLE_NO_EDITABLE);
            if (Number(actual.valor) === dto[tipo]) continue;
            this.validarRango(actual.valorMinimo, actual.valorMaximo, dto[tipo]);
            cambios.push({
                actual,
                valor: String(dto[tipo])
            });
        }
        const creadas = await this.repository.crearVersiones(cambios.map(({ actual, valor })=>({
                variableActualId: actual.id,
                codigo: actual.codigo,
                descripcion: actual.descripcion,
                modulo: actual.modulo,
                tipo: actual.tipo,
                valor,
                unidad: actual.unidad,
                valorMinimo: actual.valorMinimo,
                valorMaximo: actual.valorMaximo,
                editable: actual.editable,
                cargaEnAplicacion: actual.cargaEnAplicacion,
                motivoCambio: motivo,
                actualizadoPorId: actorId
            })));
        for (const [indice, creada] of creadas.entries()){
            await this.auditService.log({
                usuarioId: actorId,
                accion: "actualizar",
                tabla: "variables_sistema",
                registroId: String(creada.id),
                valorAnterior: {
                    codigo: creada.codigo,
                    valor: cambios[indice].actual.valor
                },
                valorNuevo: {
                    codigo: creada.codigo,
                    valor: creada.valor,
                    motivo
                },
                direccionIp: ip
            });
        }
        return creadas;
    }
    /** Un permiso o regla de roles solo admite nombres de roles que existen, tal como están escritos. */ async validarRoles(valor) {
        if (!this.permisos) return;
        const existentes = await this.permisos.nombresDeRoles();
        const rolesElegidos = (0, _permisosregistro.separarRoles)(valor);
        const desconocidos = rolesElegidos.filter((rol)=>!existentes.includes(rol));
        if (rolesElegidos.length === 0 || desconocidos.length > 0) {
            throw new _common.BadRequestException(`Escriba nombres de roles existentes separados por comas. No existe: ${desconocidos.join(", ")}.`);
        }
    }
    /** Valida que los códigos de una variable de catálogo existan en `valores_catalogo`. */ async validarCatalogo(lista, valor) {
        const codigos = (0, _permisosregistro.separarRoles)(valor);
        if (codigos.length === 0) {
            throw new _common.BadRequestException("Seleccione al menos un valor del catálogo.");
        }
        if (typeof this.repository.findCodigosCatalogo !== "function") return;
        const existentes = await this.repository.findCodigosCatalogo(lista);
        if (existentes.length === 0) return;
        const desconocidos = codigos.filter((c)=>!existentes.includes(c));
        if (desconocidos.length > 0) {
            throw new _common.BadRequestException(`Seleccione valores válidos del catálogo. No existe: ${desconocidos.join(", ")}.`);
        }
    }
    validarTipo(tipo, valor) {
        if (tipo === "entero") {
            // Debe ser un número entero válido (sin puntos, comas ni letras)
            if (!/^-?\d+$/.test(valor)) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.NUMERO_ENTERO);
            }
        } else if (tipo === "decimal") {
            if (!/^-?\d+(\.\d+)?$/.test(valor) || !Number.isFinite(Number(valor))) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.NUMERO_DECIMAL);
            }
        } else if (tipo === "booleano") {
            const normalizado = valor.toLowerCase();
            if (![
                "true",
                "false",
                "1",
                "0"
            ].includes(normalizado)) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.BOOLEANO_INVALIDO);
            }
        } else if (tipo === "fecha") {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.FECHA_INVALIDA);
            }
            const [anio, mes, dia] = valor.split("-").map(Number);
            const fecha = new Date(Date.UTC(anio, mes - 1, dia));
            if (fecha.getUTCFullYear() !== anio || fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== dia) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.FECHA_INVALIDA);
            }
        } else if (tipo === "hora") {
            if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(valor)) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.HORA_INVALIDA);
            }
        } else if (tipo === "lista") {
            if (valor.split(",").some((item)=>item.trim() === "")) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.LISTA_ELEMENTO_VACIO);
            }
        }
    }
    validarRango(min, max, valor) {
        if (min !== null && valor < min) {
            if (min === 0 && max === 60) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.VALOR_RANGO_0_60);
            }
            throw new _common.BadRequestException(`El valor debe estar entre ${min} y ${max ?? "sin límite"}.`);
        }
        if (max !== null && valor > max) {
            if (min === 0 && max === 60) {
                throw new _common.BadRequestException(_constants.ERROR_MESSAGES.VALOR_RANGO_0_60);
            }
            throw new _common.BadRequestException(`El valor debe estar entre ${min ?? 0} y ${max}.`);
        }
    }
    async validarPesosNota(codigoActual, nuevoPeso) {
        const pesosVigentes = await this.repository.findPesosNotaVigentes();
        let suma = nuevoPeso;
        for (const p of pesosVigentes){
            if (p.codigo !== codigoActual) {
                suma += Number(p.valor);
            }
        }
        // Tolerancia por precisión de flotantes (100 %)
        if (Math.abs(suma - 100) > 0.001) {
            throw new _common.BadRequestException(_constants.ERROR_MESSAGES.PESOS_SUMA_100);
        }
    }
    constructor(repository, auditService, permisos){
        this.repository = repository;
        this.auditService = auditService;
        this.permisos = permisos;
    }
};
VariablesSistemaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.VariablesSistemaRepository === "undefined" ? Object : _repositories.VariablesSistemaRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _permisosservice.PermisosService === "undefined" ? Object : _permisosservice.PermisosService
    ])
], VariablesSistemaService);

//# sourceMappingURL=variables-sistema.service.js.map