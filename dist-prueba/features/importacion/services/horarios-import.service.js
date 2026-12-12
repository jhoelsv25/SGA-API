"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosImportService", {
    enumerable: true,
    get: function() {
        return HorariosImportService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _cacheservice = require("../../../core/cache/cache.service");
const _repositories = require("../repositories");
const _utils = require("../utils");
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
function minutosDesdeHHMM(hora) {
    const parsed = (0, _utils.normalizarHoraTexto)(hora);
    return parsed ? parsed.minutos : 0;
}
let HorariosImportService = class HorariosImportService {
    async resolverAnioValido(anioAcademicoId) {
        const anio = await this.repo.findAnioParaImportacion(anioAcademicoId);
        if (!anio || anio.estado === "cerrado") {
            throw new _common.BadRequestException("No existe un año académico activo o planificado abierto para importar horarios.");
        }
        return anio;
    }
    async previsualizarFilas(filas, anioAcademicoId) {
        const anio = await this.resolverAnioValido(anioAcademicoId);
        const [secciones, cursos, cursosSeccion, bloquesExistentes] = await Promise.all([
            this.repo.listarSeccionesActivasConTutor(anio.id),
            this.repo.listarCursosActivos(),
            this.repo.listarCursosSeccionDeAnio(anio.id),
            this.repo.listarHorariosDeAnio(anio.id)
        ]);
        const cursoSeccionMap = new Map(cursosSeccion.map((cs)=>[
                `${cs.seccionId}:${cs.cursoId}`,
                cs
            ]));
        const bloquesPorSeccion = new Map();
        const bloquesPorDocente = new Map();
        for (const b of bloquesExistentes){
            const mem = {
                seccionId: b.seccionId,
                cursoSeccionId: b.cursoSeccionId,
                docenteId: b.docenteId,
                diaSemana: b.diaSemana,
                inicioMin: minutosDesdeHHMM(b.horaInicio),
                finMin: minutosDesdeHHMM(b.horaFin),
                horaInicio: (0, _utils.normalizarHoraTexto)(b.horaInicio)?.hora ?? b.horaInicio.slice(0, 5),
                horaFin: (0, _utils.normalizarHoraTexto)(b.horaFin)?.hora ?? b.horaFin.slice(0, 5),
                tipoBloque: b.tipoBloque,
                descripcionSeccion: `${b.gradoNumero}.° ${b.seccionNombre}`
            };
            const arrSec = bloquesPorSeccion.get(b.seccionId) ?? [];
            arrSec.push(mem);
            bloquesPorSeccion.set(b.seccionId, arrSec);
            if (b.docenteId) {
                const arrDoc = bloquesPorDocente.get(b.docenteId) ?? [];
                arrDoc.push(mem);
                bloquesPorDocente.set(b.docenteId, arrDoc);
            }
        }
        const filasAnalizadas = [];
        let validasCount = 0;
        let omitidasCount = 0;
        let erroresCount = 0;
        for(let i = 0; i < filas.length; i++){
            const filaRaw = filas[i];
            const datos = Array.isArray(filaRaw) ? Object.assign({}, filaRaw) : filaRaw;
            const numeroFila = i + 2;
            const analizada = this.analizarFila({
                numeroFila,
                datos,
                secciones,
                cursos,
                cursoSeccionMap,
                bloquesPorSeccion,
                bloquesPorDocente
            });
            filasAnalizadas.push(analizada);
            if (analizada.estado === "valida") validasCount++;
            else if (analizada.estado === "ya_registrada") omitidasCount++;
            else erroresCount++;
        }
        return {
            anioAcademicoId: anio.id,
            filasAnalizadas,
            validasCount,
            omitidasCount,
            erroresCount
        };
    }
    analizarFila(params) {
        const { numeroFila, datos, secciones, cursos, cursoSeccionMap, bloquesPorSeccion, bloquesPorDocente } = params;
        const gradoTxt = (0, _utils.getStr)(datos, "grado");
        const seccionTxt = (0, _utils.getStr)(datos, "seccion");
        const diaTxt = (0, _utils.getStr)(datos, "diaSemana", "dia_semana", "dia");
        const inicioTxt = (0, _utils.getStr)(datos, "horaInicio", "hora_inicio");
        const finTxt = (0, _utils.getStr)(datos, "horaFin", "hora_fin");
        const tipoRaw = (0, _utils.getOptStr)(datos, "tipoBloque", "tipo_bloque", "tipo");
        const cursoTxt = (0, _utils.getOptStr)(datos, "curso");
        const aulaTxt = (0, _utils.getOptStr)(datos, "aula");
        const seccion = (0, _utils.resolverSeccionPorGradoYNombre)(secciones, gradoTxt, seccionTxt);
        if (!seccion) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: `No se encontró una sección activa para "${gradoTxt} ${seccionTxt}".`
            };
        }
        const gradoSeccion = `${seccion.gradoNombre} - ${seccion.nombre}`;
        const diaSemana = (0, _utils.normalizarDiaSemana)(diaTxt);
        if (!diaSemana) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion
                },
                estado: "error",
                accion: "omitir",
                mensaje: `Día de semana inválido ("${diaTxt}"). Use Lunes a Viernes o 1 a 5.`
            };
        }
        const diaNombre = _utils.NOMBRES_DIA_SEMANA[diaSemana] ?? diaTxt;
        const inicio = (0, _utils.normalizarHoraTexto)(inicioTxt);
        const fin = (0, _utils.normalizarHoraTexto)(finTxt);
        if (!inicio || !fin || fin.minutos <= inicio.minutos) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    diaNombre
                },
                estado: "error",
                accion: "omitir",
                mensaje: `Rango horario inválido ("${inicioTxt}" - "${finTxt}").`
            };
        }
        const horarioTexto = `${diaNombre} ${inicio.hora}–${fin.hora}`;
        const tipoBloque = (0, _utils.normalizarTipoBloque)(tipoRaw);
        if (!tipoBloque) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    diaNombre,
                    horarioTexto
                },
                estado: "error",
                accion: "omitir",
                mensaje: `Tipo de bloque inválido ("${tipoRaw}"). Use clase o receso.`
            };
        }
        let cursoSeccionId = null;
        let docenteId = null;
        let cursoNombre = tipoBloque === "receso" ? "Receso" : "";
        if (tipoBloque === "clase") {
            if (!cursoTxt) {
                return {
                    numeroFila,
                    datos: {
                        ...datos,
                        gradoSeccion,
                        diaNombre,
                        horarioTexto
                    },
                    estado: "error",
                    accion: "omitir",
                    mensaje: "El curso es obligatorio para bloques de tipo clase."
                };
            }
            const curso = (0, _utils.resolverCursoPorTexto)(cursos, cursoTxt);
            if (!curso) {
                return {
                    numeroFila,
                    datos: {
                        ...datos,
                        gradoSeccion,
                        diaNombre,
                        horarioTexto
                    },
                    estado: "error",
                    accion: "omitir",
                    mensaje: `No existe un curso activo que coincida con "${cursoTxt}".`
                };
            }
            cursoNombre = curso.nombre;
            const cs = cursoSeccionMap.get(`${seccion.id}:${curso.id}`);
            if (!cs) {
                return {
                    numeroFila,
                    datos: {
                        ...datos,
                        gradoSeccion,
                        diaNombre,
                        horarioTexto,
                        cursoNombre
                    },
                    estado: "error",
                    accion: "omitir",
                    mensaje: `El curso ${curso.nombre} no figura en la carga académica de ${gradoSeccion}. Importe primero la Carga Académica.`
                };
            }
            cursoSeccionId = cs.id;
            docenteId = cs.docenteId;
        }
        const existentesSeccion = bloquesPorSeccion.get(seccion.id) ?? [];
        const identico = existentesSeccion.find((b)=>b.diaSemana === diaSemana && b.inicioMin === inicio.minutos && b.finMin === fin.minutos && b.tipoBloque === tipoBloque && (tipoBloque === "receso" || b.cursoSeccionId === cursoSeccionId));
        if (identico) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    diaNombre,
                    horarioTexto,
                    cursoNombre
                },
                estado: "ya_registrada",
                accion: "omitir",
                mensaje: "Este bloque ya se encuentra registrado en el horario."
            };
        }
        const solapado = existentesSeccion.find((b)=>b.diaSemana === diaSemana && inicio.minutos < b.finMin && fin.minutos > b.inicioMin);
        if (solapado) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    diaNombre,
                    horarioTexto,
                    cursoNombre
                },
                estado: "error",
                accion: "omitir",
                mensaje: `Superposición en ${gradoSeccion} el ${diaNombre} (${solapado.horaInicio}–${solapado.horaFin}).`
            };
        }
        if (docenteId) {
            const ocupadosDoc = bloquesPorDocente.get(docenteId) ?? [];
            const cruce = ocupadosDoc.find((b)=>b.seccionId !== seccion.id && b.diaSemana === diaSemana && inicio.minutos < b.finMin && fin.minutos > b.inicioMin);
            if (cruce) {
                return {
                    numeroFila,
                    datos: {
                        ...datos,
                        gradoSeccion,
                        diaNombre,
                        horarioTexto,
                        cursoNombre
                    },
                    estado: "error",
                    accion: "omitir",
                    mensaje: `Cruce docente el ${diaNombre} con ${cruce.descripcionSeccion} (${cruce.horaInicio}–${cruce.horaFin}).`
                };
            }
        }
        const nuevoMem = {
            seccionId: seccion.id,
            cursoSeccionId,
            docenteId,
            diaSemana,
            inicioMin: inicio.minutos,
            finMin: fin.minutos,
            horaInicio: inicio.hora,
            horaFin: fin.hora,
            tipoBloque,
            descripcionSeccion: `${seccion.gradoNumero}.° ${seccion.nombre}`
        };
        existentesSeccion.push(nuevoMem);
        bloquesPorSeccion.set(seccion.id, existentesSeccion);
        if (docenteId) {
            const arrDoc = bloquesPorDocente.get(docenteId) ?? [];
            arrDoc.push(nuevoMem);
            bloquesPorDocente.set(docenteId, arrDoc);
        }
        return {
            numeroFila,
            datos: {
                ...datos,
                _seccionId: seccion.id,
                _cursoSeccionId: cursoSeccionId,
                _diaSemana: diaSemana,
                _horaInicio: inicio.hora,
                _horaFin: fin.hora,
                _tipoBloque: tipoBloque,
                _aula: aulaTxt || null,
                gradoSeccion,
                diaNombre,
                horarioTexto,
                cursoNombre
            },
            estado: "valida",
            accion: "crear",
            mensaje: `Registrará ${cursoNombre} (${horarioTexto}).`
        };
    }
    async procesarFila(datos, actorId, ip) {
        const seccionId = (0, _utils.getOptStr)(datos, "_seccionId");
        const cursoSeccionId = (0, _utils.getOptStr)(datos, "_cursoSeccionId") || null;
        const diaSemana = typeof datos._diaSemana === "number" ? datos._diaSemana : (0, _utils.normalizarDiaSemana)((0, _utils.getStr)(datos, "diaSemana", "dia_semana", "dia"));
        const horaInicio = (0, _utils.getOptStr)(datos, "_horaInicio") || (0, _utils.getStr)(datos, "horaInicio");
        const horaFin = (0, _utils.getOptStr)(datos, "_horaFin") || (0, _utils.getStr)(datos, "horaFin");
        const tipoRaw = (0, _utils.getOptStr)(datos, "_tipoBloque") || (0, _utils.getOptStr)(datos, "tipoBloque");
        const tipoBloque = (0, _utils.normalizarTipoBloque)(tipoRaw) ?? "clase";
        const aula = (0, _utils.getOptStr)(datos, "_aula") || (0, _utils.getOptStr)(datos, "aula") || null;
        if (!seccionId || !diaSemana || !horaInicio || !horaFin) {
            return false;
        }
        if (tipoBloque === "clase" && !cursoSeccionId) {
            return false;
        }
        const bloqueId = await this.repo.insertarBloqueHorario({
            seccionId,
            cursoSeccionId: tipoBloque === "receso" ? null : cursoSeccionId,
            diaSemana,
            horaInicio,
            horaFin,
            tipoBloque,
            aula
        });
        await this.cacheService?.del(`horarios:seccion:${seccionId}`);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "horarios",
            registroId: bloqueId,
            valorNuevo: {
                seccionId,
                cursoSeccionId,
                diaSemana,
                horaInicio,
                horaFin,
                tipoBloque
            },
            direccionIp: ip
        });
        return true;
    }
    constructor(repo, auditService, cacheService){
        this.repo = repo;
        this.auditService = auditService;
        this.cacheService = cacheService;
    }
};
HorariosImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.ImportacionAcademicaRepository === "undefined" ? Object : _repositories.ImportacionAcademicaRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _cacheservice.CacheService === "undefined" ? Object : _cacheservice.CacheService
    ])
], HorariosImportService);

//# sourceMappingURL=horarios-import.service.js.map