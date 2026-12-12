"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculasImportService", {
    enumerable: true,
    get: function() {
        return MatriculasImportService;
    }
});
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _constants = require("../../matriculas/constants");
const _matriculasservice = require("../../matriculas/matriculas.service");
const _repositories = require("../../matriculas/repositories");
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
const TIPOS_MATRICULA_VALIDOS = new Set(Object.values(_constants.MATRICULA_TIPOS));
const MAPA_GRADO_PALABRA = {
    primero: 1,
    primer: 1,
    "1ero": 1,
    "1ro": 1,
    segundo: 2,
    "2do": 2,
    tercero: 3,
    tercer: 3,
    "3ero": 3,
    "3ro": 3,
    cuarto: 4,
    "4to": 4,
    quinto: 5,
    "5to": 5,
    sexto: 6,
    "6to": 6
};
function normalizarTexto(texto) {
    return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
function extraerNumeroGrado(valor) {
    const limpio = normalizarTexto(valor);
    if (!limpio) return null;
    for (const [palabra, numero] of Object.entries(MAPA_GRADO_PALABRA)){
        if (limpio.includes(palabra)) return numero;
    }
    const coincidencia = /^(\d+)/.exec(limpio);
    if (coincidencia) {
        const n = Number(coincidencia[1]);
        if (Number.isInteger(n) && n >= 1 && n <= 6) return n;
    }
    return null;
}
function normalizarNombreSeccion(valor) {
    return normalizarTexto(valor).replace(/\s+/g, "");
}
function resolverSeccion(secciones, gradoTexto, seccionTexto) {
    const numeroGrado = extraerNumeroGrado(gradoTexto);
    const gradoNorm = normalizarTexto(gradoTexto);
    const seccionNorm = normalizarNombreSeccion(seccionTexto);
    if (!seccionNorm) return null;
    const buscarPorNombre = (nombreNorm)=>{
        const candidatas = secciones.filter((s)=>normalizarNombreSeccion(s.nombre) === nombreNorm);
        if (candidatas.length === 0) return null;
        if (numeroGrado !== null) {
            const porNumero = candidatas.find((s)=>s.gradoNumero === numeroGrado);
            if (porNumero) return porNumero;
        }
        return candidatas.find((s)=>normalizarTexto(s.gradoNombre) === gradoNorm) ?? candidatas.find((s)=>normalizarTexto(s.gradoNombre).includes(gradoNorm)) ?? null;
    };
    const exacta = buscarPorNombre(seccionNorm);
    if (exacta) return exacta;
    // Fallback SIAGIE: si la sección viene prefijada con el número de grado (ej. "2 AP" -> "AP")
    if (numeroGrado !== null && seccionNorm.startsWith(String(numeroGrado))) {
        const sinPrefijoGrado = seccionNorm.slice(String(numeroGrado).length);
        if (sinPrefijoGrado) {
            return buscarPorNombre(sinPrefijoGrado);
        }
    }
    return null;
}
function normalizarTipoMatricula(raw) {
    if (!raw) return _constants.MATRICULA_TIPOS.CONTINUADOR;
    const limpio = normalizarTexto(raw);
    if (TIPOS_MATRICULA_VALIDOS.has(limpio)) {
        return limpio;
    }
    if (limpio === "ingreso" || limpio === "ingresante") return _constants.MATRICULA_TIPOS.NUEVO;
    if (limpio === "continuidad" || limpio === "promovido") return _constants.MATRICULA_TIPOS.CONTINUADOR;
    return null;
}
function validarFechaIsoOpcional(fecha) {
    if (!fecha) return (0, _marcacionreglasutil.fechaEnColegio)();
    const limpia = fecha.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(limpia)) return limpia;
    const dmy = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(limpia);
    if (dmy) {
        return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    }
    return null;
}
let MatriculasImportService = class MatriculasImportService {
    async resolverContextoAnio(anioAcademicoId) {
        const anio = await this.matriculasRepository.findAnioParaMatricula(anioAcademicoId);
        if (!anio || anio.estado !== "planificado" && anio.estado !== "en_curso") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANIO_NO_VALIDO);
        }
        const secciones = await this.matriculasRepository.listarSeccionesActivasDeAnio(anio.id);
        return {
            anioAcademicoId: anio.id,
            anioNumero: anio.anio,
            secciones
        };
    }
    async previsualizarFilas(filas, anioAcademicoId) {
        const contexto = await this.resolverContextoAnio(anioAcademicoId);
        const cuposRestantes = new Map();
        for (const s of contexto.secciones){
            cuposRestantes.set(s.id, s.vacantesDisponibles);
        }
        // Precarga en bloque (2 consultas en lugar de N+1) para previsualizar 500 filas en < 200 ms
        const filasNormalizadas = filas.map((filaRaw)=>Array.isArray(filaRaw) ? Object.assign({}, filaRaw) : filaRaw);
        const identificadores = filasNormalizadas.map((datos)=>(0, _utils.getStr)(datos, "codigoSiagie", "codigo_siagie", "codigo", "numeroDocumento", "dni")).filter(Boolean);
        const estudiantesEncontrados = await this.matriculasRepository.findEstudiantesPorCodigosODocumentos(identificadores);
        const mapaEstudiantes = new Map();
        for (const est of estudiantesEncontrados){
            if (est.codigo) mapaEstudiantes.set(est.codigo.trim(), est);
            if (est.numeroDocumento) mapaEstudiantes.set(est.numeroDocumento.trim(), est);
        }
        const matriculasExistentes = await this.matriculasRepository.findMatriculasDeEstudiantesEnAnio(estudiantesEncontrados.map((e)=>e.id), contexto.anioAcademicoId);
        const mapaMatriculas = new Map();
        for (const mat of matriculasExistentes){
            mapaMatriculas.set(mat.estudianteId, {
                id: mat.id,
                codigo: mat.codigo,
                estado: mat.estado
            });
        }
        const estudiantesEnLote = new Set();
        const filasAnalizadas = [];
        let validasCount = 0;
        let omitidasCount = 0;
        let erroresCount = 0;
        for(let i = 0; i < filasNormalizadas.length; i++){
            const datos = filasNormalizadas[i];
            const numeroFila = i + 2;
            const analizada = this.analizarFilaEnMemoria(datos, numeroFila, contexto, cuposRestantes, estudiantesEnLote, mapaEstudiantes, mapaMatriculas);
            filasAnalizadas.push(analizada);
            if (analizada.estado === "valida") validasCount++;
            else if (analizada.estado === "ya_registrada") omitidasCount++;
            else erroresCount++;
        }
        return {
            anioAcademicoId: contexto.anioAcademicoId,
            filasAnalizadas,
            validasCount,
            omitidasCount,
            erroresCount
        };
    }
    analizarFilaEnMemoria(datos, numeroFila, contexto, cuposRestantes, estudiantesEnLote, mapaEstudiantes, mapaMatriculas) {
        const identificador = (0, _utils.getStr)(datos, "codigoSiagie", "codigo_siagie", "codigo", "numeroDocumento", "dni");
        const gradoTexto = (0, _utils.getStr)(datos, "grado");
        const seccionTexto = (0, _utils.getStr)(datos, "seccion");
        if (!identificador) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: "El código SIAGIE o número de documento del estudiante es obligatorio."
            };
        }
        if (!gradoTexto || !seccionTexto) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: "El grado y la sección son obligatorios."
            };
        }
        const estudiante = mapaEstudiantes.get(identificador.trim()) ?? null;
        if (!estudiante) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: `No existe un estudiante registrado con «${identificador}».`
            };
        }
        const nombreCompleto = `${estudiante.apellidoPaterno} ${estudiante.apellidoMaterno ?? ""} ${estudiante.nombres}`.trim();
        const datosEnriquecidos = {
            ...datos,
            codigoSiagie: estudiante.codigo,
            numeroDocumento: estudiante.numeroDocumento,
            estudianteNombre: nombreCompleto
        };
        if (estudiante.estado !== "activo") {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: _constants.MATRICULA_MESSAGES.ESTUDIANTE_NO_ACTIVO
            };
        }
        if (estudiantesEnLote.has(estudiante.id)) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: "El estudiante aparece duplicado en el archivo."
            };
        }
        estudiantesEnLote.add(estudiante.id);
        const yaMatriculado = mapaMatriculas.get(estudiante.id) ?? null;
        if (yaMatriculado) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "ya_registrada",
                accion: "omitir",
                mensaje: `Ya matriculado en el año ${contexto.anioNumero} (${yaMatriculado.codigo}).`
            };
        }
        const seccion = resolverSeccion(contexto.secciones, gradoTexto, seccionTexto);
        if (!seccion) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: `No existe la sección «${seccionTexto}» para el grado «${gradoTexto}» en el año ${contexto.anioNumero}.`
            };
        }
        datosEnriquecidos.gradoSeccion = `${seccion.gradoNombre} - ${seccion.nombre}`;
        const cupos = cuposRestantes.get(seccion.id) ?? 0;
        if (cupos <= 0) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: `La sección ${seccion.gradoNombre} ${seccion.nombre} no tiene vacantes disponibles.`
            };
        }
        const tipoMatricula = normalizarTipoMatricula((0, _utils.getOptStr)(datos, "tipoMatricula", "tipo_matricula", "tipo"));
        if (!tipoMatricula) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: "Tipo de matrícula inválido. Use: nuevo, continuador o traslado."
            };
        }
        const colegioProcedencia = (0, _utils.getOptStr)(datos, "colegioProcedencia", "colegio_procedencia");
        if (tipoMatricula === _constants.MATRICULA_TIPOS.TRASLADO && !colegioProcedencia) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: _constants.MATRICULA_MESSAGES.FALTA_COLEGIO_PROCEDENCIA
            };
        }
        const fechaMatricula = validarFechaIsoOpcional((0, _utils.getOptStr)(datos, "fechaMatricula", "fecha_matricula"));
        if (!fechaMatricula) {
            return {
                numeroFila,
                datos: datosEnriquecidos,
                estado: "error",
                accion: "omitir",
                mensaje: "Formato de fecha de matrícula inválido (use DD/MM/AAAA o AAAA-MM-DD)."
            };
        }
        cuposRestantes.set(seccion.id, cupos - 1);
        return {
            numeroFila,
            datos: {
                ...datosEnriquecidos,
                _estudianteId: estudiante.id,
                _seccionId: seccion.id,
                _anioAcademicoId: contexto.anioAcademicoId,
                tipoMatricula,
                fechaMatricula
            },
            estado: "valida",
            accion: "crear",
            mensaje: `Se matriculará en ${seccion.gradoNombre} - ${seccion.nombre}.`
        };
    }
    async procesarFila(datos, anioAcademicoId, actorId, ip) {
        let estudianteId = (0, _utils.getOptStr)(datos, "_estudianteId");
        let seccionId = (0, _utils.getOptStr)(datos, "_seccionId");
        let anioId = (0, _utils.getOptStr)(datos, "_anioAcademicoId") || anioAcademicoId;
        if (!estudianteId) {
            const identificador = (0, _utils.getStr)(datos, "codigoSiagie", "codigo_siagie", "codigo", "numeroDocumento", "dni");
            const est = await this.matriculasRepository.findEstudiantePorCodigoODocumento(identificador);
            if (!est) return false;
            estudianteId = est.id;
        }
        if (!seccionId || !anioId) {
            const contexto = await this.resolverContextoAnio(anioId);
            anioId = contexto.anioAcademicoId;
            const seccion = resolverSeccion(contexto.secciones, (0, _utils.getStr)(datos, "grado"), (0, _utils.getStr)(datos, "seccion"));
            if (!seccion) return false;
            seccionId = seccion.id;
        }
        const tipo = normalizarTipoMatricula((0, _utils.getOptStr)(datos, "tipoMatricula", "tipo_matricula", "tipo")) ?? _constants.MATRICULA_TIPOS.CONTINUADOR;
        const fechaMatricula = validarFechaIsoOpcional((0, _utils.getOptStr)(datos, "fechaMatricula", "fecha_matricula")) ?? undefined;
        const esRepitente = (0, _utils.normalizarSiNo)((0, _utils.getStr)(datos, "esRepitente", "es_repitente")) ?? false;
        await this.matriculasService.matricular({
            estudianteId,
            anioAcademicoId: anioId,
            seccionId,
            tipo,
            esRepitente,
            colegioProcedencia: (0, _utils.getOptStr)(datos, "colegioProcedencia", "colegio_procedencia"),
            fechaMatricula,
            observaciones: (0, _utils.getOptStr)(datos, "observaciones")
        }, actorId, ip, {
            silenciarNotificacion: true
        });
        return true;
    }
    constructor(matriculasRepository, matriculasService){
        this.matriculasRepository = matriculasRepository;
        this.matriculasService = matriculasService;
    }
};
MatriculasImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MatriculasRepository === "undefined" ? Object : _repositories.MatriculasRepository,
        typeof _matriculasservice.MatriculasService === "undefined" ? Object : _matriculasservice.MatriculasService
    ])
], MatriculasImportService);

//# sourceMappingURL=matriculas-import.service.js.map