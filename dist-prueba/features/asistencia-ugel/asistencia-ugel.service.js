"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaUgelService", {
    enumerable: true,
    get: function() {
        return AsistenciaUgelService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _calendarioservice = require("../calendario/calendario.service");
const _institucionrepository = require("../institucion/repositories/institucion.repository");
const _constants = require("../marcaciones/constants");
const _repositories = require("../marcaciones/repositories");
const _clasesdocentequery = require("../marcaciones/repositories/clases-docente.query");
const _utils = require("../marcaciones/utils");
const _turnosrepository = require("../turnos/repositories/turnos.repository");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _constants1 = require("./constants");
const _asistenciaugelrepository = require("./repositories/asistencia-ugel.repository");
const _reporteugelutil = require("./utils/reporte-ugel.util");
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
const MESES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "setiembre",
    "octubre",
    "noviembre",
    "diciembre"
];
const INICIALES = [
    "L",
    "M",
    "M",
    "J",
    "V",
    "S",
    "D"
];
const CONDICIONES = [
    "nombrado",
    "destacado",
    "encargado",
    "contratado"
];
const diasDelMes = (mes)=>{
    const [anio, numero] = mes.split("-").map(Number);
    const total = new Date(Date.UTC(anio, numero, 0)).getUTCDate();
    return Array.from({
        length: total
    }, (_, i)=>`${mes}-${String(i + 1).padStart(2, "0")}`);
};
const diasEntre = (desde, hasta)=>{
    const fechas = [];
    for(let t = Date.parse(`${desde}T00:00:00Z`); t <= Date.parse(`${hasta}T00:00:00Z`);){
        fechas.push(new Date(t).toISOString().slice(0, 10));
        t += 86_400_000;
    }
    return fechas;
};
const capital = (t)=>t.charAt(0).toUpperCase() + t.slice(1);
const numeros = (fechas)=>fechas.map((f)=>Number(f.slice(8))).join(", ");
const marcaDe = (m)=>m ? {
        hora: m.fechaHora.slice(11, 19),
        resultado: m.resultado,
        minutosTardanza: m.minutosTardanza,
        justificada: m.justificada
    } : null;
let AsistenciaUgelService = class AsistenciaUgelService {
    /** Datos de los Anexos 03 y 04 del mes. Los días de hoy en adelante quedan en blanco. */ async reporte(mes) {
        const { fecha: hoy } = (0, _utils.ahoraEnColegio)();
        if (mes > hoy.slice(0, 7)) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.MES_FUTURO);
        const fechas = diasDelMes(mes);
        const [desde, hasta] = [
            fechas[0],
            fechas[fechas.length - 1]
        ];
        const [turnoDocentes, turnoAdministrativos] = await Promise.all([
            this.turnosRepository.findByAplicaA("docentes"),
            this.turnosRepository.findByAplicaA("administrativos")
        ]);
        if (!turnoDocentes?.activo) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.SIN_TURNO_DOCENTES);
        const [servidores, novedades, marcas, institucion, porClases, reglas, practicantes] = await Promise.all([
            this.repository.servidores(desde, hasta),
            this.repository.novedades(desde, hasta),
            this.marcacionesRepository.marcacionesEntre(desde, hasta),
            this.institucionRepository.get(),
            this.variables.isActiva(_constants.VARIABLE_HORARIO_POR_CLASES.codigo, false),
            this.reglas(),
            this.repository.practicantes(desde, hasta)
        ]);
        const docentesIds = servidores.filter((s)=>s.tipoTurno === "docentes").map((s)=>s.personaId);
        const [clases, sinClases, suspendidas] = await Promise.all([
            porClases ? (0, _clasesdocentequery.clasesDeDocentes)(this.marcacionesRepository.conexion, docentesIds, fechas) : null,
            this.calendarioService.fechasSinClases(fechas),
            this.calendarioService.fechasSinTrabajoPersonal(fechas)
        ]);
        const marcasPorClave = new Map();
        for (const m of marcas){
            const clave = (0, _clasesdocentequery.claveClases)(m.personaId, m.fechaHora.slice(0, 10));
            marcasPorClave.set(clave, [
                ...marcasPorClave.get(clave) ?? [],
                m
            ]);
        }
        const laborablesPorFecha = new Map();
        const sinNingunaMarca = [];
        const conCincoOMas = [];
        const filas = servidores.map((s)=>{
            const base = s.tipoTurno === "docentes" ? turnoDocentes : turnoAdministrativos;
            const propias = novedades.filter((n)=>n.personaId === s.personaId);
            let evaluados = fechas.map((fecha)=>{
                const clave = (0, _clasesdocentequery.claveClases)(s.personaId, fecha);
                // En días sin clases no hay horario por clases: vale el turno general.
                const turno = base?.activo && clases && !sinClases.has(fecha) ? (0, _utils.turnoSegunClases)(base, clases.get(clave) ?? [], fecha) : base;
                const laborable = Boolean(turno?.activo && fecha < hoy && !suspendidas.has(fecha) && (0, _utils.esDiaLaborable)(fecha, turno.diasLaborables) && (!s.fechaIngreso || fecha >= s.fechaIngreso) && (!s.fechaCese || fecha <= s.fechaCese));
                const delDia = marcasPorClave.get(clave) ?? [];
                if (laborable) {
                    const c = laborablesPorFecha.get(fecha) ?? {
                        esperados: 0,
                        conMarca: 0
                    };
                    c.esperados += 1;
                    if (delDia.length > 0) c.conMarca += 1;
                    laborablesPorFecha.set(fecha, c);
                }
                const novedad = propias.find((n)=>n.fechaDesde <= fecha && n.fechaHasta >= fecha);
                return (0, _reporteugelutil.evaluarDia)({
                    laborable,
                    entrada: marcaDe(delDia.find((m)=>m.tipo === "entrada")),
                    salida: marcaDe(delDia.find((m)=>m.tipo === "salida")),
                    novedad: novedad ? {
                        tipo: novedad.tipo,
                        minutos: novedad.minutos,
                        marcaOmitida: novedad.marcaOmitida
                    } : null,
                    horario: turno ?? {
                        horaEntrada: "00:00",
                        horaSalida: "00:00",
                        toleranciaMin: 0
                    },
                    incompletaEsInasistencia: reglas.incompletaEsInasistencia
                });
            });
            evaluados = (0, _reporteugelutil.aplicarTerceraTardanza)(evaluados, reglas.tardanzasParaInasistencia);
            const totales = (0, _reporteugelutil.totalizar)(evaluados);
            if (evaluados.some((d)=>d.codigo !== "") && !fechas.some((f)=>marcasPorClave.has((0, _clasesdocentequery.claveClases)(s.personaId, f)))) {
                sinNingunaMarca.push(s.nombreCompleto);
            }
            if (totales.diasInasistencia + totales.diasHuelga >= 5) conCincoOMas.push(s.nombreCompleto);
            return {
                personaId: s.personaId,
                dni: s.dni,
                nombreCompleto: s.nombreCompleto,
                cargo: s.cargo ?? "",
                condicion: s.condicion && CONDICIONES.includes(s.condicion) ? capital(s.condicion) : "",
                jornada: s.jornada,
                dias: evaluados.map((d)=>d.codigo),
                diasInasistencia: totales.diasInasistencia,
                tardanza: (0, _reporteugelutil.horasYMinutos)(totales.minutosTardanza),
                permisoSinGoce: (0, _reporteugelutil.horasYMinutos)(totales.minutosPermisoSinGoce),
                diasHuelga: totales.diasHuelga,
                observaciones: this.observaciones(fechas, evaluados, propias)
            };
        });
        const [anio, numero] = mes.split("-").map(Number);
        const borrador = hasta >= hoy;
        const encabezado = {
            dreUgel: [
                institucion?.dre,
                institucion?.ugel
            ].filter(Boolean).join(" / "),
            institucion: institucion?.nombre ?? "",
            nivelModalidad: reglas.nivelModalidad,
            turno: reglas.turno,
            periodo: `${capital(MESES[numero - 1])} ${anio}`,
            lugar: institucion?.distrito ?? "",
            director: institucion?.director ?? ""
        };
        const avisos = [];
        if (borrador) avisos.push("El mes no ha terminado: es un borrador y no debe enviarse.");
        const faltantes = [
            [
                "DRE",
                institucion?.dre
            ],
            [
                "UGEL",
                institucion?.ugel
            ],
            [
                "director",
                institucion?.director
            ],
            [
                "distrito",
                institucion?.distrito
            ]
        ].filter(([, v])=>!v).map(([k])=>k);
        if (faltantes.length > 0) avisos.push(`Complete en Institución: ${faltantes.join(", ")}. Sale en blanco.`);
        const enBlanco = fechas.filter((f)=>f < hoy && suspendidas.has(f) && (0, _utils.esDiaLaborable)(f, turnoDocentes.diasLaborables));
        if (enBlanco.length > 0) avisos.push(`En blanco por el Calendario: días ${numeros(enBlanco)}. Si el personal debía trabajar (semanas de gestión), marque en el evento «El personal trabaja».`);
        if (reglas.tardanzasParaInasistencia > 0) avisos.push("Está activado el código 3T, que no figura en el Anexo 03 modificado por la RSG 121-2018. Úselo solo si la UGEL lo confirmó.");
        const sinNadie = [
            ...laborablesPorFecha
        ].filter(([, c])=>c.conMarca === 0).map(([f])=>f).sort();
        if (sinNadie.length > 0) avisos.push(`Nadie marcó los días ${numeros(sinNadie)}. Si fue feriado o no se usó el sistema, regístrelo en el Calendario; si no, todos salen con inasistencia.`);
        if (sinNingunaMarca.length > 0) avisos.push(`Sin ninguna marca en el mes: ${sinNingunaMarca.join("; ")}.`);
        const incompletos = filas.filter((f)=>f.observaciones.includes("Marca incompleta")).length;
        if (incompletos > 0) avisos.push(`${incompletos} persona(s) con inasistencia por marca incompleta o salida anticipada. Revise las observaciones antes de enviar.`);
        const sinDatos = filas.filter((f)=>!f.cargo || !f.condicion).length;
        if (sinDatos > 0) avisos.push(`${sinDatos} persona(s) sin cargo o sin condición: complete sus fichas.`);
        if (practicantes > 0) avisos.push(`${practicantes} practicante(s) no se incluyen: la norma no los contempla.`);
        if (porClases) avisos.push("El horario del docente se está tomando de sus clases, no del Reglamento Interno (variable asistencia.docente_horario_segun_clases).");
        if (turnoDocentes.toleranciaMin > 0) avisos.push(`El turno de docentes tiene ${turnoDocentes.toleranciaMin} minutos de tolerancia. La norma (5.3.1) cuenta la tardanza desde el primer minuto.`);
        if (conCincoOMas.length > 0) avisos.push(`Con 5 o más días de inasistencia o huelga: ${conCincoOMas.join("; ")}. La inclusión de sábado y domingo (6.3.1.2) no se calcula aquí.`);
        return {
            mes,
            borrador,
            encabezado,
            calendario: fechas.map((f)=>({
                    numero: Number(f.slice(8)),
                    inicial: INICIALES[(0, _utils.diaIsoDeFecha)(f) - 1]
                })),
            filas,
            leyenda: (0, _constants1.leyendaAnexo03)(reglas.tardanzasParaInasistencia > 0).map(([c, t])=>[
                    c,
                    t
                ]),
            avisos
        };
    }
    listarNovedades(mes) {
        const fechas = diasDelMes(mes);
        return this.repository.novedades(fechas[0], fechas[fechas.length - 1], {
            incluirAnuladas: true
        });
    }
    /** Personas a las que se les puede registrar una justificación. */ async personas(mes) {
        const fechas = diasDelMes(mes);
        const lista = await this.repository.servidores(fechas[0], fechas[fechas.length - 1]);
        return lista.map(({ personaId, nombreCompleto })=>({
                personaId,
                nombreCompleto
            }));
    }
    async registrarNovedad(dto, usuarioId, ip) {
        await this.validarNovedad(dto);
        const id = await this.repository.crear(dto, usuarioId);
        await this.auditService.log({
            usuarioId,
            accion: "crear",
            tabla: "asistencia_novedades",
            registroId: id,
            valorNuevo: {
                ...dto
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants1.MENSAJES_REPORTE.GUARDADA,
            id
        };
    }
    async anularNovedad(id, motivo, usuarioId, ip) {
        const actual = await this.repository.porId(id);
        if (!actual) throw new _common.NotFoundException(_constants1.MENSAJES_REPORTE.NOVEDAD_NO_ENCONTRADA);
        if (actual.anulada) throw new _common.ConflictException(_constants1.MENSAJES_REPORTE.YA_ANULADA);
        await this.repository.anular(id, motivo.trim(), usuarioId);
        await this.auditService.log({
            usuarioId,
            accion: "actualizar",
            tabla: "asistencia_novedades",
            registroId: id,
            valorAnterior: {
                anulada: false
            },
            valorNuevo: {
                anulada: true,
                motivo: motivo.trim()
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants1.MENSAJES_REPORTE.ANULADA
        };
    }
    async validarNovedad(dto) {
        const mal = (m)=>{
            throw new _common.BadRequestException(m);
        };
        if (dto.fechaHasta < dto.fechaDesde) mal(_constants1.MENSAJES_REPORTE.RANGO_INVALIDO);
        if (_constants1.TIPOS_DE_UN_DIA.includes(dto.tipo) && dto.fechaDesde !== dto.fechaHasta) mal(_constants1.MENSAJES_REPORTE.UN_SOLO_DIA);
        if (dto.tipo === "permiso_sin_goce" && !dto.minutos) mal(_constants1.MENSAJES_REPORTE.FALTAN_MINUTOS);
        const [persona] = await this.repository.servidores(dto.fechaDesde, dto.fechaHasta, dto.personaId);
        if (!persona) mal(_constants1.MENSAJES_REPORTE.PERSONA_NO_ES_PERSONAL);
        if (dto.tipo === "trabajo_remoto") await this.validarRemoto(dto, persona);
        const cruce = await this.repository.novedades(dto.fechaDesde, dto.fechaHasta, {
            personaId: dto.personaId
        });
        if (cruce.length > 0) throw new _common.ConflictException(_constants1.MENSAJES_REPORTE.CRUCE);
        if (dto.tipo === "omision_justificada") await this.validarOmision(dto, persona);
    }
    /** Cada día de trabajo del rango debe estar sin clases y ser laborable para el personal. */ async validarRemoto(dto, persona) {
        const turno = await this.turnosRepository.findByAplicaA(persona.tipoTurno);
        const fechas = diasEntre(dto.fechaDesde, dto.fechaHasta);
        const [sinClases, sinTrabajo] = await Promise.all([
            this.calendarioService.fechasSinClases(fechas),
            this.calendarioService.fechasSinTrabajoPersonal(fechas)
        ]);
        const deTrabajo = fechas.filter((f)=>turno && (0, _utils.esDiaLaborable)(f, turno.diasLaborables));
        if (deTrabajo.length === 0 || deTrabajo.some((f)=>!sinClases.has(f) || sinTrabajo.has(f))) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.REMOTO_CON_CLASES);
    }
    /** RSG 326-2017, 6.1.5: límite mensual y plazo para presentar el sustento. */ async validarOmision(dto, persona) {
        const [limite, horas] = await Promise.all([
            this.numero(_constants1.VARIABLES_REPORTE.OMISIONES_POR_MES.codigo, _constants1.VARIABLES_REPORTE.OMISIONES_POR_MES.porDefecto),
            this.numero(_constants1.VARIABLES_REPORTE.HORAS_PARA_JUSTIFICAR.codigo, _constants1.VARIABLES_REPORTE.HORAS_PARA_JUSTIFICAR.porDefecto)
        ]);
        if (!dto.marcaOmitida) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.FALTA_MARCA_OMITIDA);
        if (!dto.presentadoEn) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.FALTA_PRESENTACION);
        const presentado = dto.presentadoEn.replace("T", " ").slice(0, 16);
        const { fecha, hora } = (0, _utils.ahoraEnColegio)();
        if (presentado > `${fecha} ${hora.slice(0, 5)}` || presentado.slice(0, 10) < dto.fechaDesde) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.PRESENTACION_FUTURA);
        // El plazo corre desde la hora programada de la marca que faltó.
        const turno = await this.turnoDelDia(persona, dto.fechaDesde);
        if (!turno) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.OMISION_SIN_HORARIO);
        const omitida = (dto.marcaOmitida === "ingreso" ? turno.horaEntrada : turno.horaSalida).slice(0, 5);
        const limiteFecha = new Date(Date.parse(`${dto.fechaDesde}T${omitida}:00Z`) + horas * 3_600_000).toISOString().slice(0, 16).replace("T", " ");
        if (presentado > limiteFecha) throw new _common.BadRequestException(_constants1.MENSAJES_REPORTE.PRESENTACION_FUERA_DE_PLAZO(horas));
        const fechas = diasDelMes(dto.fechaDesde.slice(0, 7));
        const usadas = await this.repository.novedades(fechas[0], fechas[fechas.length - 1], {
            personaId: dto.personaId
        });
        if (usadas.filter((n)=>n.tipo === "omision_justificada").length >= limite) throw new _common.ConflictException(_constants1.MENSAJES_REPORTE.LIMITE_OMISIONES(limite));
    }
    /** El mismo horario con el que se evalúa ese día en el reporte. */ async turnoDelDia(persona, fecha) {
        const base = await this.turnosRepository.findByAplicaA(persona.tipoTurno);
        if (!base?.activo) return null;
        if (persona.tipoTurno !== "docentes" || !await this.variables.isActiva(_constants.VARIABLE_HORARIO_POR_CLASES.codigo, false) || (await this.calendarioService.fechasSinClases([
            fecha
        ])).has(fecha)) {
            return base;
        }
        const clases = await (0, _clasesdocentequery.clasesDeDocentes)(this.marcacionesRepository.conexion, [
            persona.personaId
        ], [
            fecha
        ]);
        return (0, _utils.turnoSegunClases)(base, clases.get((0, _clasesdocentequery.claveClases)(persona.personaId, fecha)) ?? [], fecha);
    }
    async numero(codigo, porDefecto) {
        const valor = Number(await this.variables.getValor(codigo, String(porDefecto)));
        return Number.isFinite(valor) ? valor : porDefecto;
    }
    async reglas() {
        const [tardanzas, incompleta, nivelModalidad, turno] = await Promise.all([
            this.numero(_constants1.VARIABLES_REPORTE.TARDANZAS_PARA_INASISTENCIA.codigo, _constants1.VARIABLES_REPORTE.TARDANZAS_PARA_INASISTENCIA.porDefecto),
            this.variables.isActiva(_constants1.VARIABLES_REPORTE.INCOMPLETA_ES_INASISTENCIA.codigo, _constants1.VARIABLES_REPORTE.INCOMPLETA_ES_INASISTENCIA.porDefecto),
            this.variables.getValor(_constants1.VARIABLES_REPORTE.NIVEL_MODALIDAD.codigo, _constants1.VARIABLES_REPORTE.NIVEL_MODALIDAD.porDefecto),
            this.variables.getValor(_constants1.VARIABLES_REPORTE.TURNO.codigo, _constants1.VARIABLES_REPORTE.TURNO.porDefecto)
        ]);
        return {
            tardanzasParaInasistencia: tardanzas,
            incompletaEsInasistencia: incompleta,
            nivelModalidad,
            turno
        };
    }
    observaciones(fechas, dias, novedades) {
        const textos = [];
        const incompletos = fechas.filter((_, i)=>dias[i].motivo !== null);
        if (incompletos.length > 0) textos.push(`Marca incompleta o salida anticipada: días ${numeros(incompletos)}`);
        for (const n of novedades){
            const rango = n.fechaDesde === n.fechaHasta ? n.fechaDesde.slice(8) : `${n.fechaDesde.slice(8)}/${n.fechaDesde.slice(5, 7)} al ${n.fechaHasta.slice(8)}/${n.fechaHasta.slice(5, 7)}`;
            textos.push(`${n.documento} (${rango})`);
        }
        return textos.join(". ");
    }
    constructor(repository, marcacionesRepository, turnosRepository, calendarioService, institucionRepository, variables, auditService){
        this.repository = repository;
        this.marcacionesRepository = marcacionesRepository;
        this.turnosRepository = turnosRepository;
        this.calendarioService = calendarioService;
        this.institucionRepository = institucionRepository;
        this.variables = variables;
        this.auditService = auditService;
    }
};
AsistenciaUgelService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _asistenciaugelrepository.AsistenciaUgelRepository === "undefined" ? Object : _asistenciaugelrepository.AsistenciaUgelRepository,
        typeof _repositories.MarcacionesRepository === "undefined" ? Object : _repositories.MarcacionesRepository,
        typeof _turnosrepository.TurnosRepository === "undefined" ? Object : _turnosrepository.TurnosRepository,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _institucionrepository.InstitucionRepository === "undefined" ? Object : _institucionrepository.InstitucionRepository,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], AsistenciaUgelService);

//# sourceMappingURL=asistencia-ugel.service.js.map