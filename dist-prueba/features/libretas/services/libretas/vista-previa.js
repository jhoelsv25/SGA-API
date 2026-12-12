"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get abrir () {
        return abrir;
    },
    get cambiarAlcance () {
        return cambiarAlcance;
    },
    get contexto () {
        return contexto;
    },
    get detalle () {
        return detalle;
    },
    get historial () {
        return historial;
    },
    get listarAlcances () {
        return listarAlcances;
    },
    get misLibretas () {
        return misLibretas;
    },
    get publicar () {
        return publicar;
    },
    get seguimiento () {
        return seguimiento;
    },
    get vistaPrevia () {
        return vistaPrevia;
    }
});
const _common = require("@nestjs/common");
const _fechalimautil = require("../../../../common/utils/fecha-lima.util");
const _constants = require("../../constants");
const _utils = require("../../utils");
const _periododelanio = require("./periodo-del-anio");
const _clasificar = require("./clasificar");
async function vistaPrevia(deps, calls, seccionId, periodoId, archivos, actor) {
    calls.validarArchivos(archivos);
    const periodo = await (0, _periododelanio.periodoDelAnio)(deps, periodoId);
    await calls.exigirProgramacion(periodoId);
    await calls.exigirAlcance(actor, seccionId);
    const clasificados = await (0, _clasificar.clasificar)(deps, calls, seccionId, periodoId, periodo.anioAcademicoId, archivos);
    const resumen = (0, _utils.resumirClasificacion)(clasificados);
    return {
        mensaje: (0, _constants.mensajeVistaPrevia)(resumen.asignadas.length, resumen.sinReconocer.length, resumen.otraSeccion.length),
        asignadas: resumen.asignadas.map((item)=>({
                nombreArchivo: item.nombreArchivo,
                matriculaId: item.matriculaId,
                nombreCompleto: item.nombreCompleto,
                asignacion: item.asignacion,
                metodoReconocimiento: item.metodoReconocimiento ?? "nombre",
                estado: item.estado
            })),
        sinReconocer: resumen.sinReconocer,
        otraSeccion: resumen.otraSeccion,
        estudiantes: (await deps.repository.listarDeSeccion(seccionId, periodoId)).map((item)=>({
                matriculaId: item.matriculaId,
                nombreCompleto: item.nombreCompleto,
                estado: item.estado
            }))
    };
}
async function publicar(deps, calls, seccionId, periodoId, archivos, asignaciones, actor, ip) {
    calls.validarArchivos(archivos);
    const periodo = await (0, _periododelanio.periodoDelAnio)(deps, periodoId);
    (0, _periododelanio.exigirAnioAbierto)(periodo);
    await calls.exigirProgramacion(periodoId);
    await calls.exigirAlcance(actor, seccionId);
    const deSeccion = await deps.repository.listarDeSeccion(seccionId, periodoId);
    const otras = await deps.repository.listarCodigosOtrasSecciones(periodo.anioAcademicoId, seccionId);
    const candidatos = calls.candidatos(deSeccion, otras);
    const porMatricula = new Map(deSeccion.map((item)=>[
            item.matriculaId,
            item
        ]));
    const manualPorNombre = new Map(asignaciones.map((item)=>[
            item.nombreArchivo,
            item
        ]));
    const lista = await calls.armarPublicacion(archivos, candidatos, porMatricula, otras, manualPorNombre);
    if (lista.length === 0) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.SIN_ASIGNADAS);
    }
    const persistidos = [];
    for (const entrada of lista){
        const archivoUrl = await deps.archivos.guardar(entrada.buffer);
        persistidos.push({
            libretaId: entrada.item.libretaId,
            nombreOriginal: entrada.item.nombreArchivo,
            archivoUrl,
            tamanoBytes: entrada.tamanoBytes,
            asignacion: entrada.item.asignacion,
            codigoLeido: entrada.item.codigoLeido,
            motivo: entrada.motivo,
            esReemplazo: entrada.esReemplazo,
            estado: entrada.estado,
            usuarioEstudianteId: entrada.item.usuarioEstudianteId,
            usuarioApoderadoId: entrada.item.usuarioApoderadoId
        });
    }
    await deps.repository.publicar(persistidos.map(({ usuarioEstudianteId: _est, usuarioApoderadoId: _apo, ...item })=>item), actor.id);
    await calls.notificarPublicacion(persistidos, periodo.nombre);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "crear",
        tabla: "libretas",
        registroId: periodoId,
        valorNuevo: {
            seccionId,
            cantidad: persistidos.length,
            manuales: persistidos.filter((item)=>item.asignacion === "manual").map((item)=>item.libretaId),
            reemplazos: persistidos.filter((item)=>item.esReemplazo).map((item)=>({
                    libretaId: item.libretaId,
                    motivo: item.motivo
                }))
        },
        direccionIp: ip
    });
    return {
        mensaje: (0, _constants.mensajePublicadas)(persistidos.length),
        cantidad: persistidos.length
    };
}
async function cambiarAlcance(deps, rolId, alcance, actor, ip) {
    if (actor.role.toLowerCase() !== "administrador") {
        throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.ALCANCE_DENEGADO);
    }
    const anterior = await deps.repository.guardarAlcance(rolId, alcance, actor.id);
    await deps.auditService.log({
        usuarioId: actor.id,
        accion: "actualizar",
        tabla: "libreta_alcances",
        registroId: rolId,
        valorAnterior: {
            alcance: anterior
        },
        valorNuevo: {
            alcance
        },
        direccionIp: ip
    });
    return {
        rolId,
        alcance
    };
}
async function listarAlcances(deps, actor) {
    if (actor.role.toLowerCase() !== "administrador") {
        throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.ALCANCE_DENEGADO);
    }
    return deps.repository.listarAlcances();
}
async function seguimiento(deps, calls, periodoId, actor) {
    await calls.periodoDelAnio(periodoId);
    const alcance = await calls.alcanceEfectivo(actor);
    const seccionIds = alcance === "colegio" ? undefined : await deps.repository.seccionesDePersona(actor.personaId, alcance ?? "tutoria");
    const secciones = await deps.repository.seguimiento(periodoId, seccionIds);
    return {
        secciones: secciones.map((seccion)=>{
            const programadas = seccion.aTiempo + seccion.fueraDePlazo + seccion.pendientes;
            return {
                ...seccion,
                programadas,
                porcentajeATiempo: programadas === 0 ? 0 : Math.round(seccion.aTiempo / programadas * 100)
            };
        })
    };
}
async function detalle(deps, calls, seccionId, periodoId, actor) {
    await calls.periodoDelAnio(periodoId);
    await calls.exigirAlcance(actor, seccionId);
    return deps.repository.detalleSeccion(seccionId, periodoId);
}
async function misLibretas(deps, actor) {
    const filas = await deps.repository.misLibretas(actor.personaId, actor.role);
    return {
        libretas: filas.map((fila)=>({
                id: fila.id,
                periodoId: fila.periodoId,
                bimestre: fila.bimestre,
                estado: fila.estado,
                fechaLimite: fila.fechaLimite,
                estudianteNombre: fila.estudianteNombre,
                disponible: fila.estado !== "pendiente",
                mensaje: fila.estado === "pendiente" ? (0, _constants.mensajeNoDisponible)(fila.bimestre) : null
            }))
    };
}
async function abrir(deps, calls, libretaId, actor, ip) {
    const libreta = await deps.repository.obtenerParaApertura(libretaId);
    if (!libreta) throw new _common.NotFoundException(_constants.MENSAJES_LIBRETAS.LIBRETA_NO_ENCONTRADA);
    const esFamilia = libreta.estudiantePersonaId === actor.personaId || libreta.apoderadoPersonaIds.includes(actor.personaId);
    if (!esFamilia) {
        const alcance = await calls.alcanceEfectivo(actor);
        if (alcance !== "colegio") {
            const secciones = await deps.repository.seccionesDePersona(actor.personaId, alcance ?? "tutoria");
            if (!secciones.includes(libreta.seccionId)) {
                throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.ACCESO_DENEGADO);
            }
        }
    }
    if (libreta.estado === "pendiente" || !libreta.archivoUrl) {
        throw new _common.BadRequestException((0, _constants.mensajeNoDisponible)(libreta.bimestre));
    }
    if (esFamilia && !libreta.vistoEn) {
        await deps.repository.registrarPrimeraVista(libretaId, actor.id);
        await deps.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "libretas",
            registroId: libretaId,
            valorNuevo: {
                primeraVista: true
            },
            direccionIp: ip
        });
    }
    return {
        ruta: deps.archivos.rutaAbsoluta(libreta.archivoUrl),
        nombre: libreta.nombreArchivo ?? "libreta.pdf"
    };
}
async function historial(deps, libretaId, actor) {
    if (!_constants.ROLES_HISTORIAL.includes(actor.role.toLowerCase())) {
        throw new _common.ForbiddenException(_constants.MENSAJES_LIBRETAS.HISTORIAL_DENEGADO);
    }
    const libreta = await deps.repository.obtenerParaApertura(libretaId);
    if (!libreta) throw new _common.NotFoundException(_constants.MENSAJES_LIBRETAS.LIBRETA_NO_ENCONTRADA);
    const archivos = await deps.repository.historial(libretaId);
    return {
        libretaId,
        bimestre: libreta.bimestre,
        archivos: archivos.map((archivo)=>({
                ...archivo,
                vigencia: archivo.vigente ? 1 : 0
            }))
    };
}
async function contexto(deps, calls, actor) {
    const anioId = await deps.repository.anioDeTrabajo(deps.anioLectivo.id());
    const alcance = await calls.alcanceEfectivo(actor);
    const [periodos, secciones] = await Promise.all([
        deps.repository.listarPeriodos(anioId),
        deps.repository.listarSecciones(anioId)
    ]);
    const permitidas = alcance === "colegio" ? null : new Set(await deps.repository.seccionesDePersona(actor.personaId, alcance ?? "tutoria"));
    const hoy = (0, _fechalimautil.fechaHoyLima)();
    return {
        puedeProgramar: calls.puedeProgramar(actor),
        esAdministrador: actor.role.toLowerCase() === "administrador",
        alcance,
        periodos: periodos.map((periodo)=>({
                id: periodo.id,
                nombre: periodo.nombre,
                fechaLimite: periodo.fechaLimite,
                fechaInicio: periodo.fechaInicio ?? null,
                fechaFin: periodo.fechaFin ?? null,
                programada: periodo.fechaLimite !== null,
                vigente: periodo.fechaInicio != null && periodo.fechaFin != null && hoy >= periodo.fechaInicio && hoy <= periodo.fechaFin
            })),
        secciones: secciones.filter((seccion)=>!permitidas || permitidas.has(seccion.id))
    };
}

//# sourceMappingURL=vista-previa.js.map