"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionAsistenciaService", {
    enumerable: true,
    get: function() {
        return ImportacionAsistenciaService;
    }
});
const _nodefs = /*#__PURE__*/ _interop_require_wildcard(require("node:fs"));
const _nodepath = /*#__PURE__*/ _interop_require_wildcard(require("node:path"));
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _biometricoservice = require("../../biometrico/biometrico.service");
const _calendarioservice = require("../../calendario/calendario.service");
const _marcacionesbiometricasrepository = require("../../marcaciones/repositories/marcaciones-biometricas.repository");
const _marcacionesrepository = require("../../marcaciones/repositories/marcaciones.repository");
const _utils = require("../../marcaciones/utils");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _importacionasistenciaconstants = require("../constants/importacion-asistencia.constants");
const _importacionasistenciarepository = require("../repositories/importacion-asistencia.repository");
const _utils1 = require("../utils");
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
/** Firmas de los dos formatos del Excel: `.xls` (OLE2) y `.xlsx` (ZIP). */ const FIRMA_XLS = [
    0xd0,
    0xcf,
    0x11,
    0xe0
];
const FIRMA_XLSX = [
    0x50,
    0x4b,
    0x03,
    0x04
];
function fechasDelPeriodo(desde, hasta) {
    const fechas = [];
    const fin = Date.parse(`${hasta}T00:00:00Z`);
    for(let t = Date.parse(`${desde}T00:00:00Z`); t <= fin; t += 86_400_000){
        fechas.push(new Date(t).toISOString().slice(0, 10));
    }
    return fechas;
}
function ultimoDiaDelMes(mes) {
    const [anio, numero] = mes.split("-").map(Number);
    return new Date(Date.UTC(anio, numero, 0)).toISOString().slice(0, 10);
}
let ImportacionAsistenciaService = class ImportacionAsistenciaService {
    async listar() {
        const filas = await this.repository.recientes();
        return filas.map((f)=>({
                id: f.id,
                codigo: f.codigo,
                mes: f.periodoDesde.slice(0, 7),
                estado: f.estado,
                nombreArchivo: f.nombreArchivo,
                creadaEn: f.creadaEn,
                confirmadaEn: f.confirmadaEn,
                cerradaEn: f.cerradaEn
            }));
    }
    async cierreDisponible(usuario) {
        const roles = await this.rolesQueCierran();
        return {
            habilitada: !usuario.impersonatedBy && roles.includes(usuario.role)
        };
    }
    async crear(archivo, mes, usuario, ip) {
        if (!archivo?.buffer) throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.SIN_ARCHIVO);
        const extension = _nodepath.extname(archivo.originalname).toLowerCase();
        const firma = extension === ".xls" ? FIRMA_XLS : extension === ".xlsx" ? FIRMA_XLSX : null;
        if (!firma || !firma.every((byte, i)=>archivo.buffer[i] === byte) || archivo.size >= _importacionasistenciaconstants.IMPORTACION_ARCHIVO_MAX_BYTES) {
            throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.ARCHIVO_INVALIDO);
        }
        const periodoDesde = `${mes}-01`;
        const delMes = await this.repository.delMes(periodoDesde);
        if (delMes.some((f)=>f.estado === "cerrada")) {
            throw new _common.ConflictException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.MES_CERRADO);
        }
        const nombreHoja = await this.variables.getValor(_importacionasistenciaconstants.VARIABLES_IMPORTACION.NOMBRE_HOJA, _importacionasistenciaconstants.VALORES_POR_DEFECTO_IMPORTACION.NOMBRE_HOJA);
        let lectura;
        try {
            lectura = (0, _utils1.leerAsistenciaExcel)(archivo.buffer, nombreHoja);
        } catch (error) {
            if (error instanceof _utils1.ErrorLecturaExcel) throw new _common.BadRequestException(error.message);
            throw error;
        }
        if (lectura.periodoDesde.slice(0, 7) !== mes) {
            throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION.PERIODO_DISTINTO(mes, `${lectura.periodoDesde} a ${lectura.periodoHasta}`));
        }
        const secuencia = String(await this.repository.contarDelMes(periodoDesde) + 1).padStart(3, "0");
        const codigo = `ASIST-${mes}-${secuencia}`;
        const archivoUrl = await this.guardarArchivo(archivo, codigo, extension);
        const fila = await this.repository.crear({
            codigo,
            periodoDesde,
            periodoHasta: ultimoDiaDelMes(mes),
            nombreArchivo: archivo.originalname.slice(0, 255),
            archivoUrl,
            hoja: lectura.hoja,
            datos: {
                empleados: lectura.empleados,
                advertencias: lectura.advertencias,
                vinculos: {},
                correcciones: {},
                reconocidos: await this.reconocerCodigos({
                    empleados: lectura.empleados,
                    advertencias: [],
                    vinculos: {},
                    correcciones: {}
                })
            },
            creadaPorId: usuario.id
        });
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "crear",
            tabla: "importaciones_asistencia",
            registroId: fila.id,
            valorNuevo: {
                codigo,
                mes,
                empleados: lectura.empleados.length,
                archivo: fila.nombreArchivo
            },
            direccionIp: ip
        });
        return this.construirDetalle(fila);
    }
    async detalle(id) {
        const fila = await this.requerir(id);
        if (fila.estado === "borrador") await this.reconocerLosNuevos(fila);
        return this.construirDetalle(fila);
    }
    /**
   * Un código que se asignó a una persona (en «Accesos y credenciales») después de subir el archivo se
   * reconoce al volver a abrir el borrador, sin tener que importar de nuevo.
   */ async reconocerLosNuevos(fila) {
        const reconocidos = fila.datos.reconocidos;
        if (!reconocidos) return;
        const pendientes = fila.datos.empleados.map((e)=>e.codigo).filter((codigo)=>!reconocidos[codigo] && !(codigo in fila.datos.vinculos));
        if (pendientes.length === 0) return;
        const nuevos = await Promise.all(pendientes.map(async (codigo)=>[
                codigo,
                await this.crudas.buscarPersonaId(codigo)
            ]));
        const hallados = nuevos.filter(([, personaId])=>personaId);
        if (hallados.length === 0) return;
        fila.datos.reconocidos = {
            ...reconocidos,
            ...Object.fromEntries(hallados)
        };
        await this.repository.guardarDatos(fila.id, fila.datos);
    }
    async vincular(id, dto, usuario, ip) {
        const fila = await this.requerirBorrador(id);
        const codigo = dto.codigo.trim();
        if (!fila.datos.empleados.some((e)=>e.codigo === codigo)) {
            throw new _common.NotFoundException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.EMPLEADO_NO_EXISTE);
        }
        if (dto.personaId === undefined) {
            delete fila.datos.vinculos[codigo];
        } else if (dto.personaId === null) {
            fila.datos.vinculos[codigo] = null;
        } else {
            const persona = await this.marcacionesRepository.findPersonaParaMarcar(dto.personaId);
            if (!persona) throw new _common.NotFoundException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.PERSONA_NO_ENCONTRADA);
            if (dto.guardarEnPersona) {
                await this.biometrico.asignarCodigo(dto.personaId, {
                    codigo
                }, usuario.id, ip);
            }
            fila.datos.vinculos[codigo] = dto.personaId;
        }
        await this.repository.guardarDatos(id, fila.datos);
        return this.construirDetalle(fila);
    }
    /** Ignora de una vez todos los códigos que siguen sin persona (los que no se reconocieron ni se vincularon). */ async ignorarSinVincular(id, usuario, ip) {
        const fila = await this.requerirBorrador(id);
        const { detalle } = await this.analizar(fila);
        const codigos = detalle.empleados.filter((e)=>!e.persona && !e.ignorado).map((e)=>e.codigo);
        for (const codigo of codigos)fila.datos.vinculos[codigo] = null;
        await this.repository.guardarDatos(id, fila.datos);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "importaciones_asistencia",
            registroId: id,
            valorNuevo: {
                ignorados: codigos
            },
            direccionIp: ip
        });
        return this.construirDetalle(fila);
    }
    async corregirMarcas(id, dto, usuario, ip) {
        const fila = await this.requerirBorrador(id);
        const codigo = dto.codigo.trim();
        const empleado = fila.datos.empleados.find((e)=>e.codigo === codigo);
        if (!empleado) throw new _common.NotFoundException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.EMPLEADO_NO_EXISTE);
        if (dto.fecha < fila.periodoDesde || dto.fecha > fila.periodoHasta) {
            throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.FECHA_FUERA_DEL_PERIODO);
        }
        const anterior = fila.datos.correcciones[codigo]?.[dto.fecha] ?? empleado.marcas[dto.fecha] ?? [];
        fila.datos.correcciones[codigo] = {
            ...fila.datos.correcciones[codigo],
            [dto.fecha]: dto.marcas
        };
        await this.repository.guardarDatos(id, fila.datos);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "importaciones_asistencia",
            registroId: id,
            valorAnterior: {
                codigo,
                fecha: dto.fecha,
                marcas: anterior
            },
            valorNuevo: {
                codigo,
                fecha: dto.fecha,
                marcas: dto.marcas
            },
            direccionIp: ip
        });
        return this.construirDetalle(fila);
    }
    async descartar(id, usuario, ip) {
        const fila = await this.requerirBorrador(id);
        await this.repository.descartar(fila.id);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "eliminar",
            tabla: "importaciones_asistencia",
            registroId: id,
            valorAnterior: {
                codigo: fila.codigo,
                estado: fila.estado
            },
            direccionIp: ip
        });
    }
    async confirmar(id, dto, usuario, ip) {
        const fila = await this.requerirBorrador(id);
        const delMes = await this.repository.delMes(fila.periodoDesde);
        if (delMes.some((f)=>f.estado === "cerrada")) {
            throw new _common.ConflictException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.MES_CERRADO);
        }
        const anterior = delMes.find((f)=>f.estado === "confirmada" && f.id !== id) ?? null;
        if (anterior && !dto.reemplazar) {
            throw new _common.ConflictException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.YA_CONFIRMADA(anterior.codigo));
        }
        const { detalle, turnoDe } = await this.analizar(fila);
        const sinVincular = detalle.empleados.filter((e)=>!e.persona && !e.ignorado && e.dias.some((d)=>d.marcas.length > 0));
        if (sinVincular.length > 0) {
            throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.SIN_VINCULAR(sinVincular.length));
        }
        const nuevas = [];
        for (const empleado of detalle.empleados){
            if (!empleado.persona || empleado.ignorado) continue;
            const turnoId = turnoDe(empleado.persona.tipo)?.id ?? null;
            for (const dia of empleado.dias){
                if (dia.entrada) {
                    nuevas.push({
                        personaId: empleado.persona.id,
                        turnoId,
                        tipo: "entrada",
                        fecha: dia.fecha,
                        fechaHora: `${dia.fecha} ${dia.entrada}:00`,
                        resultado: dia.estado === "tardanza" ? "tardanza" : "puntual",
                        minutosTardanza: dia.minutosTardanza
                    });
                }
                if (dia.salida) {
                    const anticipada = dia.estado !== "sin_referencia" && dia.salidaEsperada !== null && (0, _utils.minutosDelDia)(dia.salida) < (0, _utils.minutosDelDia)(dia.salidaEsperada);
                    nuevas.push({
                        personaId: empleado.persona.id,
                        turnoId,
                        tipo: "salida",
                        fecha: dia.fecha,
                        fechaHora: `${dia.fecha} ${dia.salida}:00`,
                        resultado: anticipada ? "salida_anticipada" : "puntual",
                        minutosTardanza: 0
                    });
                }
            }
        }
        const registradas = await this.repository.confirmar({
            importacionId: id,
            reemplazadaId: anterior?.id ?? null,
            nuevas,
            usuarioId: usuario.id
        });
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "importaciones_asistencia",
            registroId: id,
            valorAnterior: {
                estado: "borrador"
            },
            valorNuevo: {
                estado: "confirmada",
                codigo: fila.codigo,
                marcaciones: registradas,
                ...anterior ? {
                    reemplaza: anterior.codigo
                } : {}
            },
            direccionIp: ip
        });
        return {
            mensaje: _importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.CONFIRMADA(fila.codigo, registradas),
            marcaciones: registradas
        };
    }
    async cerrar(id, usuario, ip) {
        if (!(await this.cierreDisponible(usuario)).habilitada) {
            throw new _common.ForbiddenException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.NO_PUEDE_CERRAR);
        }
        const fila = await this.requerir(id);
        if (fila.estado !== "confirmada") {
            throw new _common.BadRequestException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.SOLO_CONFIRMADA_SE_CIERRA);
        }
        await this.repository.cerrar(id, usuario.id);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "importaciones_asistencia",
            registroId: id,
            valorAnterior: {
                estado: "confirmada"
            },
            valorNuevo: {
                estado: "cerrada",
                codigo: fila.codigo,
                rol: usuario.role
            },
            direccionIp: ip
        });
        return {
            mensaje: _importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.CERRADA(fila.codigo)
        };
    }
    // ─── Cálculo ──────────────────────────────────────────────────────────────
    async construirDetalle(fila) {
        return (await this.analizar(fila)).detalle;
    }
    async analizar(fila) {
        const fechas = fechasDelPeriodo(fila.periodoDesde, fila.periodoHasta);
        const [turnos, sinClases, sinTrabajo, tolerancia, rebote, porDescuento, anteriores, sinImportacion] = await Promise.all([
            this.repository.turnosDelPersonal(),
            this.calendario.fechasSinClases(fechas),
            this.calendario.fechasSinTrabajoPersonal(fechas),
            this.entero(_importacionasistenciaconstants.VARIABLES_IMPORTACION.TOLERANCIA_MIN, _importacionasistenciaconstants.VALORES_POR_DEFECTO_IMPORTACION.TOLERANCIA_MIN),
            this.entero("biometrico.minutos_antirrebote", 5),
            this.entero(_importacionasistenciaconstants.VARIABLES_IMPORTACION.TARDANZAS_PARA_DESCUENTO, _importacionasistenciaconstants.VALORES_POR_DEFECTO_IMPORTACION.TARDANZAS_PARA_DESCUENTO),
            this.repository.delMes(fila.periodoDesde),
            this.repository.marcacionesSinImportacion(fila.periodoDesde, fila.periodoHasta)
        ]);
        const turnoDe = (tipo)=>turnos.find((t)=>t.aplicaA === tipo);
        if (!fila.datos.reconocidos) {
            fila.datos.reconocidos = await this.reconocerCodigos(fila.datos);
            await this.repository.guardarDatos(fila.id, fila.datos);
        }
        const reconocidos = fila.datos.reconocidos;
        const personaDe = new Map(fila.datos.empleados.map((e)=>[
                e.codigo,
                e.codigo in fila.datos.vinculos ? fila.datos.vinculos[e.codigo] : reconocidos[e.codigo] ?? null
            ]));
        const idsPersonas = [
            ...new Set([
                ...personaDe.values()
            ].filter((p)=>Boolean(p)))
        ];
        const infoPersona = new Map(await Promise.all(idsPersonas.map(async (personaId)=>{
            const p = await this.marcacionesRepository.findPersonaParaMarcar(personaId);
            return [
                personaId,
                p && p.vigente && (p.tipoPersona === "docentes" || p.tipoPersona === "administrativos") ? {
                    id: personaId,
                    nombre: p.nombreCompleto,
                    tipo: p.tipoPersona
                } : "no_personal"
            ];
        })));
        const docentes = [
            ...infoPersona.values()
        ].filter((p)=>p !== "no_personal" && p.tipo === "docentes");
        const clases = await this.repository.clasesDe(docentes.map((d)=>d.id), fechas);
        const empleados = fila.datos.empleados.map((e)=>{
            const personaId = personaDe.get(e.codigo) ?? null;
            const info = personaId ? infoPersona.get(personaId) : undefined;
            const persona = info && info !== "no_personal" ? info : null;
            const ignoradoAposta = e.codigo in fila.datos.vinculos && fila.datos.vinculos[e.codigo] === null;
            const noEsPersonal = info === "no_personal";
            const dias = fechas.map((fecha)=>{
                const marcas = fila.datos.correcciones[e.codigo]?.[fecha] ?? e.marcas[fecha] ?? [];
                const referencia = this.referenciaDe(persona, fecha, turnoDe, clases, sinClases, sinTrabajo);
                const noLaborable = (0, _utils.diaIsoDeFecha)(fecha) > 5 || (persona?.tipo === "docentes" ? sinClases.has(fecha) : sinTrabajo.has(fecha));
                return {
                    ...(0, _utils1.analizarDia)(fecha, marcas, referencia, tolerancia, rebote),
                    noLaborable
                };
            });
            return {
                codigo: e.codigo,
                nombreReloj: e.nombre,
                persona,
                ignorado: ignoradoAposta || noEsPersonal,
                motivoIgnorado: ignoradoAposta ? "Ignorado en la importación" : noEsPersonal ? "No es personal vigente (docente o administrativo)" : null,
                dias,
                totales: (0, _utils1.totalizarTardanzas)(dias, porDescuento)
            };
        });
        const anterior = anteriores.find((f)=>f.estado === "confirmada" && f.id !== fila.id) ?? null;
        const advertencias = [
            ...fila.datos.advertencias
        ];
        if (sinImportacion > 0) {
            advertencias.push(`El mes ya tiene ${sinImportacion} marcaciones del reloj que no vienen de una importación; no se tocan y pueden duplicar días.`);
        }
        const detalle = {
            id: fila.id,
            codigo: fila.codigo,
            estado: fila.estado,
            mes: fila.periodoDesde.slice(0, 7),
            periodoDesde: fila.periodoDesde,
            periodoHasta: fila.periodoHasta,
            nombreArchivo: fila.nombreArchivo,
            hoja: fila.hoja,
            tardanzasParaDescuento: porDescuento,
            confirmadaAnterior: anterior ? {
                id: anterior.id,
                codigo: anterior.codigo,
                estado: anterior.estado
            } : null,
            empleados,
            fechas: fechas.map((fecha)=>({
                    fecha,
                    diaSemana: (0, _utils.diaIsoDeFecha)(fecha),
                    noLaborable: (0, _utils.diaIsoDeFecha)(fecha) > 5 || sinClases.has(fecha) || sinTrabajo.has(fecha)
                })),
            resumen: {
                empleados: empleados.length,
                vinculados: empleados.filter((e)=>e.persona && !e.ignorado).length,
                sinVincular: empleados.filter((e)=>!e.persona && !e.ignorado).length,
                ignorados: empleados.filter((e)=>e.ignorado).length,
                conTardanza: empleados.filter((e)=>e.totales.tardanzas > 0).length
            },
            advertencias
        };
        return {
            detalle,
            turnoDe
        };
    }
    /** Reconoce cada código del archivo (código biométrico, credencial, docente o documento), en paralelo. */ async reconocerCodigos(datos) {
        const pares = await Promise.all(datos.empleados.map(async (e)=>[
                e.codigo,
                await this.crudas.buscarPersonaId(e.codigo)
            ]));
        return Object.fromEntries(pares);
    }
    referenciaDe(persona, fecha, turnoDe, clases, sinClases, sinTrabajo) {
        const sinReferencia = {
            entradaEsperada: null,
            salidaEsperada: null,
            calculaTardanza: false
        };
        if (!persona) return sinReferencia;
        if (persona.tipo === "docentes") {
            // Día sin clases (feriado, vacaciones, suspensión): no hay primera sesión con qué medir.
            if (sinClases.has(fecha) || sinTrabajo.has(fecha)) return sinReferencia;
            const delDia = clases.get(`${persona.id}|${fecha}`) ?? [];
            if (delDia.length > 0) {
                return {
                    entradaEsperada: delDia.map((c)=>c.horaInicio).sort((a, b)=>(0, _utils.minutosDelDia)(a) - (0, _utils.minutosDelDia)(b))[0],
                    salidaEsperada: delDia.map((c)=>c.horaFin).sort((a, b)=>(0, _utils.minutosDelDia)(b) - (0, _utils.minutosDelDia)(a))[0],
                    calculaTardanza: true
                };
            }
            const turno = turnoDe("docentes");
            return {
                ...sinReferencia,
                entradaEsperada: turno?.horaEntrada ?? null,
                salidaEsperada: turno?.horaSalida ?? null
            };
        }
        const turno = turnoDe("administrativos");
        if (!turno) return sinReferencia;
        return {
            entradaEsperada: turno.horaEntrada,
            salidaEsperada: turno.horaSalida,
            calculaTardanza: (0, _utils.esDiaLaborable)(fecha, turno.diasLaborables) && !sinTrabajo.has(fecha) && !sinClases.has(fecha)
        };
    }
    // ─── Apoyo ────────────────────────────────────────────────────────────────
    async requerir(id) {
        const fila = await this.repository.buscar(id);
        if (!fila) throw new _common.NotFoundException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.NO_EXISTE);
        return fila;
    }
    async requerirBorrador(id) {
        const fila = await this.requerir(id);
        if (fila.estado !== "borrador") throw new _common.ConflictException(_importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.SOLO_BORRADOR);
        return fila;
    }
    async entero(codigo, porDefecto) {
        const valor = Number.parseInt(await this.variables.getValor(codigo, String(porDefecto)), 10);
        return Number.isNaN(valor) || valor < 0 ? porDefecto : valor;
    }
    async rolesQueCierran() {
        return (await this.variables.getValor(_importacionasistenciaconstants.VARIABLES_IMPORTACION.ROLES_CERRAR_MES, "")).split(",").map((rol)=>rol.trim()).filter(Boolean);
    }
    async guardarArchivo(archivo, codigo, extension) {
        const ruta = _nodepath.join(process.cwd(), "uploads", _importacionasistenciaconstants.CARPETA_IMPORTACIONES_ASISTENCIA, `${codigo}${extension}`);
        try {
            await _nodefs.promises.mkdir(_nodepath.dirname(ruta), {
                recursive: true
            });
            await _nodefs.promises.writeFile(ruta, archivo.buffer);
        } catch  {
            return null;
        }
        return `/uploads/${_importacionasistenciaconstants.CARPETA_IMPORTACIONES_ASISTENCIA}/${codigo}${extension}`;
    }
    constructor(repository, marcacionesRepository, crudas, calendario, variables, biometrico, auditService){
        this.repository = repository;
        this.marcacionesRepository = marcacionesRepository;
        this.crudas = crudas;
        this.calendario = calendario;
        this.variables = variables;
        this.biometrico = biometrico;
        this.auditService = auditService;
    }
};
ImportacionAsistenciaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _importacionasistenciarepository.ImportacionAsistenciaRepository === "undefined" ? Object : _importacionasistenciarepository.ImportacionAsistenciaRepository,
        typeof _marcacionesrepository.MarcacionesRepository === "undefined" ? Object : _marcacionesrepository.MarcacionesRepository,
        typeof _marcacionesbiometricasrepository.MarcacionesBiometricasRepository === "undefined" ? Object : _marcacionesbiometricasrepository.MarcacionesBiometricasRepository,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _biometricoservice.BiometricoService === "undefined" ? Object : _biometricoservice.BiometricoService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], ImportacionAsistenciaService);

//# sourceMappingURL=importacion-asistencia.service.js.map