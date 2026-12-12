"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcacionesRepository", {
    enumerable: true,
    get: function() {
        return MarcacionesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _esestudiantesql = require("../../../common/utils/es-estudiante.sql");
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _bloqueopinutil = require("../../credenciales/utils/bloqueo-pin.util");
const _utils = require("../../../common/utils");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _clasesdocentequery = require("./clases-docente.query");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
const nombreCompletoSql = (0, _drizzleorm.sql)`TRIM(${_schema.personas.apellidoPaterno} || ' ' || COALESCE(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres})`;
// Columna calificada a mano: con una sola tabla Drizzle escribe solo "id" dentro de las subconsultas.
const esEstudiante = (0, _esestudiantesql.esEstudianteSql)(_drizzleorm.sql.raw('"personas"."id"'));
const tipoPersonaSql = (0, _drizzleorm.sql)`CASE
  WHEN ${esEstudiante} THEN 'estudiantes'
  WHEN EXISTS (SELECT 1 FROM ${_schema.docentes} d WHERE d.persona_id = ${_schema.personas.id}) THEN 'docentes'
  ELSE 'administrativos' END`;
const columnasCredencial = {
    id: _schema.credenciales.id,
    personaId: _schema.credenciales.personaId,
    pinHash: _schema.credenciales.pinHash,
    verificacionHash: _schema.clavesMarcado.verificacionHash,
    longitudVerificacion: _schema.clavesMarcado.longitudVerificacion,
    activa: _schema.credenciales.activa,
    venceEn: _schema.credenciales.venceEn,
    intentosFallidos: _schema.credenciales.intentosFallidos,
    segundosBloqueo: _bloqueopinutil.segundosDeBloqueoSql
};
function siguienteDia(fecha) {
    return (0, _dayjs.default)(fecha).add(1, "day").format("YYYY-MM-DD");
}
let MarcacionesRepository = class MarcacionesRepository {
    /** Para las consultas compartidas entre módulos (p. ej. las clases del docente). */ get conexion() {
        return this.db;
    }
    seleccion() {
        return {
            id: _schema.marcaciones.id,
            personaId: _schema.marcaciones.personaId,
            nombreCompleto: nombreCompletoSql,
            fotoUrl: _schema.personas.fotoUrl,
            tipoPersona: tipoPersonaSql,
            tipo: _schema.marcaciones.tipo,
            fechaHora: _schema.marcaciones.fechaHora,
            origen: _schema.marcaciones.origen,
            resultado: _schema.marcaciones.resultado,
            minutosTardanza: _schema.marcaciones.minutosTardanza,
            justificada: _schema.marcaciones.justificada,
            motivoJustificacion: _schema.marcaciones.motivoJustificacion,
            justificadaEn: _schema.marcaciones.justificadaEn,
            observacion: _schema.marcaciones.observacion,
            equipoCodigo: _schema.marcaciones.equipoCodigo,
            // Nombre actual de esa computadora; los anteriores están en la bitácora
            equipoNombre: (0, _drizzleorm.sql)`(SELECT COALESCE(s.nombre, 'Kiosko ' ||
        (SELECT count(*) FROM solicitudes_kiosko x WHERE x.solicitado_en <= s.solicitado_en))
        FROM solicitudes_kiosko s WHERE s.codigo = marcaciones.equipo_codigo)`
        };
    }
    mapear(fila) {
        return {
            ...fila,
            tipoPersona: fila.tipoPersona,
            tipo: fila.tipo,
            origen: fila.origen,
            resultado: fila.resultado
        };
    }
    /** Busca por el código del carné (QR) y, si no existe, por el DNI escrito en el kiosko. */ async findCredencialPorCodigo(codigo) {
        const porCodigo = await this.primeraCredencial((0, _drizzleorm.eq)(_schema.credenciales.codigo, codigo));
        if (porCodigo) return porCodigo;
        const [porDocumento] = await this.db.select(columnasCredencial).from(_schema.credenciales).leftJoin(_schema.clavesMarcado, (0, _drizzleorm.eq)(_schema.clavesMarcado.personaId, _schema.credenciales.personaId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.credenciales.personaId)).where((0, _drizzleorm.eq)(_schema.personas.numeroDocumento, codigo)).orderBy((0, _drizzleorm.desc)(_schema.credenciales.activa), (0, _drizzleorm.desc)(_schema.credenciales.emitidaEn)).limit(1);
        return porDocumento ?? null;
    }
    findCredencialPorClaveMarcado(codigo) {
        return this.primeraCredencial((0, _drizzleorm.eq)(_schema.clavesMarcado.codigo, codigo));
    }
    findCredencialPorCarne(codigo) {
        return this.primeraCredencial((0, _drizzleorm.eq)(_schema.credenciales.codigo, codigo));
    }
    /** El lector entrega solo los dígitos del QR (`CR-70123456-482` llega como `70123456482`). */ findCredencialPorDigitosDelCarne(digitos) {
        return this.primeraCredencial((0, _drizzleorm.sql)`regexp_replace(${_schema.credenciales.codigo}, '\\D', '', 'g') = ${digitos}`);
    }
    findCredencialDePersona(personaId) {
        return this.primeraCredencial((0, _drizzleorm.eq)(_schema.credenciales.personaId, personaId));
    }
    async findPersonaIdPorDocumento(numeroDocumento) {
        const [fila] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.numeroDocumento, numeroDocumento)).limit(1);
        return fila?.id ?? null;
    }
    /** La persona de un estudiante por su DNI o su código de estudiante; el DNI tiene prioridad. */ async findPersonaDeEstudiante(texto) {
        const porDocumento = (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, texto);
        const [fila] = await this.db.select({
            personaId: _schema.personas.id
        }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.or)(porDocumento, (0, _drizzleorm.eq)(_schema.estudiantes.codigo, texto)))).orderBy((0, _drizzleorm.desc)((0, _drizzleorm.sql)`${porDocumento}`)).limit(1);
        return fila?.personaId ?? null;
    }
    /** La credencial activa más reciente que cumple la condición; la clave de marcado es de la persona. */ async primeraCredencial(condicion) {
        const [fila] = await this.db.select(columnasCredencial).from(_schema.credenciales).leftJoin(_schema.clavesMarcado, (0, _drizzleorm.eq)(_schema.clavesMarcado.personaId, _schema.credenciales.personaId)).where(condicion).orderBy((0, _drizzleorm.desc)(_schema.credenciales.activa), (0, _drizzleorm.desc)(_schema.credenciales.emitidaEn)).limit(1);
        return fila ?? null;
    }
    async registrarPinFallido(credencialId) {
        const variables = await this.db.select({
            codigo: _schema.variablesSistema.codigo,
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.variablesSistema.codigo, Object.values(_bloqueopinutil.VARIABLES_BLOQUEO_PIN)), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        const leer = (codigo, porDefecto)=>{
            const valor = Number(variables.find((v)=>v.codigo === codigo)?.valor ?? porDefecto);
            return Number.isInteger(valor) && valor >= 0 ? valor : porDefecto;
        };
        const maximo = leer(_bloqueopinutil.VARIABLES_BLOQUEO_PIN.INTENTOS, _bloqueopinutil.BLOQUEO_PIN_POR_DEFECTO.intentos);
        const minutos = leer(_bloqueopinutil.VARIABLES_BLOQUEO_PIN.MINUTOS, _bloqueopinutil.BLOQUEO_PIN_POR_DEFECTO.minutos);
        // En una sola sentencia: dos envíos a la vez no pueden contar como uno. Un bloqueo ya vencido
        // reinicia la cuenta y uno vigente no se alarga.
        const vencido = (0, _drizzleorm.sql)`${_schema.credenciales.bloqueadaHasta} <= now()`;
        const nuevos = (0, _drizzleorm.sql)`(CASE WHEN ${vencido} THEN 1 ELSE ${_schema.credenciales.intentosFallidos} + 1 END)`;
        const [fila] = await this.db.update(_schema.credenciales).set({
            intentosFallidos: (0, _drizzleorm.sql)`LEAST(${nuevos}, 32000)`,
            bloqueadaHasta: (0, _drizzleorm.sql)`CASE
          WHEN ${_schema.credenciales.bloqueadaHasta} > now() THEN ${_schema.credenciales.bloqueadaHasta}
          WHEN ${maximo}::int > 0 AND ${nuevos} >= ${maximo}::int THEN date_trunc('second', now()) + make_interval(mins => ${minutos}::int)
          ELSE NULL END`
        }).where((0, _drizzleorm.eq)(_schema.credenciales.id, credencialId)).returning({
            segundos: _bloqueopinutil.segundosDeBloqueoSql
        });
        return fila?.segundos ?? 0;
    }
    async limpiarIntentosPin(credencialId) {
        await this.db.update(_schema.credenciales).set({
            intentosFallidos: 0,
            bloqueadaHasta: null
        }).where((0, _drizzleorm.eq)(_schema.credenciales.id, credencialId));
    }
    async findPersonaParaMarcar(personaId) {
        // Con una sola tabla Drizzle no califica las columnas: las subconsultas usan "personas"."id" explícito.
        const [fila] = await this.db.select({
            personaId: _schema.personas.id,
            nombres: _schema.personas.nombres,
            nombreCompleto: nombreCompletoSql,
            fotoUrl: _schema.personas.fotoUrl,
            estudianteId: (0, _drizzleorm.sql)`(SELECT e.id FROM ${_schema.estudiantes} e WHERE e.persona_id = "personas"."id" LIMIT 1)`,
            esEstudiante,
            docenteActivo: (0, _drizzleorm.sql)`(SELECT (d.estado = 'activo' AND d.eliminado_en IS NULL) FROM ${_schema.docentes} d WHERE d.persona_id = "personas"."id" LIMIT 1)`,
            cargoVigente: (0, _drizzleorm.sql)`EXISTS (SELECT 1 FROM ${_schema.personaCargos} pc WHERE pc.persona_id = "personas"."id" AND pc.vigente)`
        }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, personaId)).limit(1);
        if (!fila) return null;
        if (fila.estudianteId && fila.esEstudiante) {
            return {
                ...base(fila),
                tipoPersona: "estudiantes",
                estudianteId: fila.estudianteId,
                vigente: true
            };
        }
        if (fila.docenteActivo !== null) {
            return {
                ...base(fila),
                tipoPersona: "docentes",
                estudianteId: null,
                vigente: fila.docenteActivo
            };
        }
        if (fila.cargoVigente) {
            return {
                ...base(fila),
                tipoPersona: "administrativos",
                estudianteId: null,
                vigente: true
            };
        }
        return {
            ...base(fila),
            tipoPersona: null,
            estudianteId: null,
            vigente: false
        };
        function base(f) {
            return {
                personaId: f.personaId,
                nombres: f.nombres,
                nombreCompleto: f.nombreCompleto,
                fotoUrl: f.fotoUrl
            };
        }
    }
    async tieneMatriculaVigente(estudianteId, anioAcademicoId) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id
        }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).limit(1);
        return Boolean(fila);
    }
    /** Clases de un docente en una fecha, para calcular su entrada y salida esperadas. */ async clasesDeDocenteEnFecha(personaId, fecha) {
        const clases = await (0, _clasesdocentequery.clasesDeDocentes)(this.db, [
            personaId
        ], [
            fecha
        ]);
        return clases.get((0, _clasesdocentequery.claveClases)(personaId, fecha)) ?? [];
    }
    async marcacionesDePersonaEnFecha(personaId, fecha) {
        const filas = await this.db.select({
            id: _schema.marcaciones.id,
            tipo: _schema.marcaciones.tipo,
            fechaHora: _schema.marcaciones.fechaHora,
            origen: _schema.marcaciones.origen
        }).from(_schema.marcaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcaciones.personaId, personaId), (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} >= ${`${fecha} 00:00:00`}::timestamp`, (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp`)).orderBy(_schema.marcaciones.fechaHora);
        return filas.map((f)=>({
                ...f,
                tipo: f.tipo,
                origen: f.origen
            }));
    }
    /**
   * Ejecuta `trabajo` con un bloqueo por persona y día: kiosko, reloj y marcación manual leen y guardan por turnos,
   * así dos envíos a la vez no crean dos entradas. Las escrituras de `trabajo` son atómicas. Dentro solo se usa el
   * repositorio recibido: pedir otra conexión del pool con el bloqueo tomado puede agotarlo.
   */ async conBloqueoDelDia(personaId, fecha, trabajo) {
        return this.db.transaction(async (tx)=>{
            const clave = `marcacion:${personaId}:${fecha}`;
            await tx.execute((0, _drizzleorm.sql)`SELECT pg_advisory_xact_lock(hashtextextended(${clave}, 0))`);
            return trabajo(new MarcacionesRepository(tx));
        });
    }
    async insertar(data) {
        const [creada] = await this.db.insert(_schema.marcaciones).values({
            personaId: data.personaId,
            credencialId: data.credencialId,
            turnoId: data.turnoId,
            tipo: data.tipo,
            fechaHora: data.fechaHora,
            origen: data.origen,
            resultado: data.resultado,
            minutosTardanza: data.minutosTardanza,
            observacion: data.observacion ?? null,
            registradaPorId: data.registradaPorId ?? null,
            equipoId: data.equipoId ?? null,
            equipoCodigo: data.equipoCodigo ?? null
        }).returning({
            id: _schema.marcaciones.id
        });
        const completa = await this.findById(creada.id);
        if (!completa) throw new Error("La marcación recién creada no se pudo leer.");
        return completa;
    }
    /**
   * La marca nueva toma el lugar de la guardada (salida más tarde o entrada más temprana). La justificación era
   * de la hora anterior, así que se quita; los valores anteriores quedan en la bitácora.
   */ async reemplazar(id, data) {
        await this.db.update(_schema.marcaciones).set({
            credencialId: data.credencialId,
            turnoId: data.turnoId,
            fechaHora: data.fechaHora,
            origen: data.origen,
            resultado: data.resultado,
            minutosTardanza: data.minutosTardanza,
            observacion: data.observacion ?? null,
            registradaPorId: data.registradaPorId ?? null,
            equipoId: data.equipoId ?? null,
            equipoCodigo: data.equipoCodigo ?? null,
            justificada: false,
            motivoJustificacion: null,
            justificadaPorId: null,
            justificadaEn: null
        }).where((0, _drizzleorm.eq)(_schema.marcaciones.id, id));
        const completa = await this.findById(id);
        if (!completa) throw new Error("La marcación reemplazada no se pudo leer.");
        return completa;
    }
    async reetiquetar(id, cambio) {
        await this.db.update(_schema.marcaciones).set({
            tipo: cambio.tipo,
            resultado: cambio.resultado,
            minutosTardanza: cambio.minutosTardanza,
            justificada: false,
            motivoJustificacion: null,
            justificadaPorId: null,
            justificadaEn: null
        }).where((0, _drizzleorm.eq)(_schema.marcaciones.id, id));
    }
    async findById(id) {
        const [fila] = await this.db.select(this.seleccion()).from(_schema.marcaciones).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.marcaciones.personaId)).where((0, _drizzleorm.eq)(_schema.marcaciones.id, id)).limit(1);
        return fila ? this.mapear(fila) : null;
    }
    async justificar(id, motivo, usuarioId) {
        await this.db.update(_schema.marcaciones).set({
            justificada: true,
            motivoJustificacion: motivo,
            justificadaPorId: usuarioId,
            justificadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.marcaciones.id, id));
        const actualizada = await this.findById(id);
        if (!actualizada) throw new Error("La marcación justificada no se pudo leer.");
        return actualizada;
    }
    /** Marcaciones completas entre dos fechas (incluidas), opcionalmente de una persona. */ async marcacionesEntre(desde, hasta, personaId) {
        const filas = await this.db.select(this.seleccion()).from(_schema.marcaciones).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.marcaciones.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} >= ${`${desde} 00:00:00`}::timestamp`, (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} < ${`${siguienteDia(hasta)} 00:00:00`}::timestamp`, personaId ? (0, _drizzleorm.eq)(_schema.marcaciones.personaId, personaId) : undefined)).orderBy(_schema.marcaciones.fechaHora);
        return filas.map((f)=>this.mapear(f));
    }
    async panelDelDia(fecha, anioAcademicoId) {
        const delDia = await this.db.select(this.seleccion()).from(_schema.marcaciones).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.marcaciones.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} >= ${`${fecha} 00:00:00`}::timestamp`, (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp`)).orderBy((0, _drizzleorm.desc)(_schema.marcaciones.fechaHora));
        const lista = delDia.map((f)=>this.mapear(f));
        const sinEntradaHoy = (0, _drizzleorm.sql)`NOT EXISTS (
      SELECT 1 FROM ${_schema.marcaciones} mar
      WHERE mar.persona_id = ${_schema.personas.id} AND mar.tipo = 'entrada'
        AND mar.fecha_hora >= ${`${fecha} 00:00:00`}::timestamp
        AND mar.fecha_hora < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp)`;
        const estudiantesFaltan = anioAcademicoId ? await this.db.select({
            personaId: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            detalle: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"), sinEntradaHoy)).orderBy(_schema.personas.apellidoPaterno, _schema.personas.apellidoMaterno, _schema.personas.nombres) : [];
        const docentesFaltan = await this.db.select({
            personaId: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            detalle: (0, _drizzleorm.sql)`'Docente'`
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.estado, "activo"), (0, _drizzleorm.sql)`${_schema.docentes.eliminadoEn} IS NULL`, sinEntradaHoy));
        const administrativosFaltan = await this.db.select({
            personaId: _schema.personas.id,
            nombreCompleto: nombreCompletoSql,
            detalle: _schema.cargos.nombre
        }).from(_schema.personaCargos).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.personaCargos.personaId)).innerJoin(_schema.cargos, (0, _drizzleorm.eq)(_schema.cargos.id, _schema.personaCargos.cargoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.vigente, true), (0, _drizzleorm.sql)`NOT EXISTS (SELECT 1 FROM ${_schema.docentes} d WHERE d.persona_id = ${_schema.personas.id})`, (0, _drizzleorm.sql)`NOT ${esEstudiante}`, // El cargo "Estudiante" o "Apoderado(a)" de un exalumno no lo pone en la lista del personal.
        (0, _drizzleorm.sql)`(${(0, _drizzleorm.notInArray)(_schema.cargos.nombre, [
            ..._esestudiantesql.CARGOS_ESTUDIANTE_APODERADO
        ])} OR NOT EXISTS (SELECT 1 FROM ${_schema.estudiantes} e WHERE e.persona_id = ${_schema.personas.id}))`, sinEntradaHoy));
        const grupo = (filtro, faltan)=>{
            const marcaron = lista.filter(filtro);
            return {
                marcaron,
                faltan,
                totalTardanzas: marcaron.filter((m)=>m.resultado === "tardanza").length
            };
        };
        return {
            estudiantes: grupo((m)=>m.tipoPersona === "estudiantes", estudiantesFaltan),
            personal: grupo((m)=>m.tipoPersona !== "estudiantes", [
                ...docentesFaltan,
                ...administrativosFaltan
            ])
        };
    }
    async reporte(query, limite) {
        const condiciones = [
            (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} >= ${`${query.desde} 00:00:00`}::timestamp`,
            (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora} < ${`${siguienteDia(query.hasta)} 00:00:00`}::timestamp`
        ];
        if (query.personaId) condiciones.push((0, _drizzleorm.eq)(_schema.marcaciones.personaId, query.personaId));
        if (query.tipoPersona) condiciones.push((0, _drizzleorm.sql)`${tipoPersonaSql} = ${query.tipoPersona}`);
        if (query.seccionId) {
            condiciones.push((0, _drizzleorm.sql)`EXISTS (
        SELECT 1 FROM ${_schema.matriculas} m JOIN ${_schema.estudiantes} e ON e.id = m.estudiante_id
        WHERE e.persona_id = ${_schema.marcaciones.personaId} AND m.seccion_id = ${query.seccionId})`);
        }
        const cursor = (0, _utils.decodeCursor)(query.cursor);
        if (cursor) {
            condiciones.push((0, _drizzleorm.sql)`(${_schema.marcaciones.fechaHora}, ${_schema.marcaciones.id}) < (${cursor.fechaHora}::timestamp, ${cursor.id}::uuid)`);
        }
        const filas = await this.db.select(this.seleccion()).from(_schema.marcaciones).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.marcaciones.personaId)).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.desc)(_schema.marcaciones.fechaHora), (0, _drizzleorm.desc)(_schema.marcaciones.id)).limit(limite + 1);
        const hayMas = filas.length > limite;
        const pagina = filas.slice(0, limite).map((f)=>this.mapear(f));
        const ultima = pagina[pagina.length - 1];
        return {
            data: pagina,
            nextCursor: hayMas && ultima ? (0, _utils.encodeCursor)({
                fechaHora: ultima.fechaHora,
                id: ultima.id
            }) : null,
            hasMore: hayMas,
            limit: limite
        };
    }
    async findApoderadosDePersonaEstudiante(personaId) {
        const rows = await this.db.select({
            usuarioId: _schema.usuarios.id,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno
        }).from(_schema.estudiantes).innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.apoderados.personaId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.apoderados.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return rows.map((r)=>({
                usuarioId: r.usuarioId,
                apoderadoNombre: `${r.nombres} ${r.apellidoPaterno}`.trim()
            }));
    }
    constructor(db){
        this.db = db;
    }
};
MarcacionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MarcacionesRepository);

//# sourceMappingURL=marcaciones.repository.js.map