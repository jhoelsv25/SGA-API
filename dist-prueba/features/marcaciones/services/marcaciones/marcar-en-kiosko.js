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
    get autenticarCredencial () {
        return autenticarCredencial;
    },
    get identificarCodigoEnKiosko () {
        return identificarCodigoEnKiosko;
    },
    get justificar () {
        return justificar;
    },
    get marcarEnKiosko () {
        return marcarEnKiosko;
    },
    get registrarDesdeReloj () {
        return registrarDesdeReloj;
    },
    get registrarManual () {
        return registrarManual;
    }
});
const _common = require("@nestjs/common");
const _utils = require("../../../../common/utils");
const _bloqueopinutil = require("../../../credenciales/utils/bloqueo-pin.util");
const _clavemarcadoutil = require("../../../credenciales/utils/clave-marcado.util");
const _sesionesclaseconstants = require("../../../sesiones-clase/constants/sesiones-clase.constants");
const _constants = require("../../constants");
const _utils1 = require("../../utils");
async function marcarEnKiosko(deps, calls, tokenEquipo, dto) {
    const { equipo, codigo: equipoCodigo } = await deps.equiposService.validarKiosko(tokenEquipo);
    if (!equipo) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.EQUIPO_NO_AUTORIZADO);
    }
    if (equipo.proposito !== _constants.PROPOSITO_EQUIPO_MARCACION) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.EQUIPO_SIN_PROPOSITO);
    }
    let identificada;
    if (dto.pin) {
        const { credencial, persona } = await calls.autenticarCredencial(dto.codigo, dto.pin);
        identificada = {
            credencialId: credencial.id,
            persona
        };
    } else {
        const estudiante = await personaPorQrODocumento(deps, dto.codigo);
        if (!estudiante) {
            // Donde solo marcan estudiantes no hay a quién pedirle PIN: el dato está mal
            const soloEstudiantes = !(0, _utils1.equipoPermite)(equipo.usuariosPermitidos, "docentes") && !(0, _utils1.equipoPermite)(equipo.usuariosPermitidos, "administrativos");
            if (soloEstudiantes && !await estudianteRequierePin(deps)) {
                throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.DNI_O_CODIGO_INCORRECTO);
            }
            return {
                registrada: false,
                requierePin: true,
                mensaje: _constants.MENSAJES_MARCACION.INGRESE_PIN,
                nombreCompleto: "",
                fotoUrl: null
            };
        }
        identificada = estudiante;
    }
    const { credencialId, persona } = identificada;
    const { fecha, hora, fechaHora } = (0, _utils1.ahoraEnColegio)();
    if (!(0, _utils1.equipoPermite)(equipo.usuariosPermitidos, persona.tipoPersona)) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.EQUIPO_EQUIVOCADO);
    }
    await calls.exigirMatriculaSiEstudiante(persona);
    // Lo guardado al llegar el pedido: sirve para reconocer otro envío del kiosko que se procese a la vez.
    const alLlegar = new Set((await deps.repository.marcacionesDePersonaEnFecha(persona.personaId, fecha)).map((m)=>m.id));
    const minutosEntreVias = await calls.minutosEntreVias();
    // Los estudiantes solo marcan entrada: para ellos no hay salida falsa posible.
    const segundosDobleLectura = persona.tipoPersona === "estudiantes" ? 0 : await calls.segundosDobleLectura();
    const turno = await calls.turnoDePersona(persona.personaId, persona.tipoPersona, fecha);
    const diaConClases = turno ? await calls.esDiaDeAsistencia(fecha, turno, persona.tipoPersona) : false;
    const resultado = await deps.repository.conBloqueoDelDia(persona.personaId, fecha, async (repositorio)=>{
        const previas = await repositorio.marcacionesDePersonaEnFecha(persona.personaId, fecha);
        const simultanea = previas.find((m)=>m.origen === "kiosko" && !alLlegar.has(m.id)) ?? (0, _utils1.lecturaRepetidaEnKiosko)(previas, fechaHora, segundosDobleLectura);
        if (simultanea) {
            return {
                estado: "simultanea",
                previas,
                simultanea
            };
        }
        const decision = (0, _utils1.decidirMarca)({
            esEstudiante: persona.tipoPersona === "estudiantes",
            previas,
            fechaHora,
            origen: "kiosko",
            minutosEntreVias
        });
        if (decision.accion === "ignorar") {
            return {
                estado: "ignorada",
                previas,
                decision
            };
        }
        const turnoVigente = calls.exigirTurno(turno);
        const evaluacion = (0, _utils1.evaluarMarcacion)(decision.tipo, turnoVigente, hora, diaConClases);
        const reetiquetada = decision.accion === "registrar" && decision.reetiquetar ? await calls.reetiquetarEntradaComoSalida(repositorio, decision.reetiquetar, turnoVigente, diaConClases) : undefined;
        const { marcacion: creada, reemplazo } = await calls.guardarMarca(repositorio, {
            personaId: persona.personaId,
            credencialId,
            turnoId: turnoVigente.id,
            tipo: decision.tipo,
            fechaHora,
            origen: "kiosko",
            resultado: evaluacion.resultado,
            minutosTardanza: evaluacion.minutosTardanza,
            equipoId: equipo.id,
            equipoCodigo
        }, decision.accion === "reemplazar" ? decision.marca : undefined);
        return {
            estado: "registrada",
            tipo: decision.tipo,
            evaluacion,
            creada,
            reetiquetada,
            reemplazo
        };
    });
    if (resultado.estado === "simultanea") {
        return {
            registrada: false,
            mensaje: (0, _constants.mensajeYaMarcoReciente)((0, _utils1.horaDeFechaHora)(resultado.simultanea.fechaHora)),
            nombreCompleto: persona.nombreCompleto,
            fotoUrl: persona.fotoUrl
        };
    }
    if (resultado.estado === "ignorada") {
        await calls.dejarRastroDeIgnorada(persona.personaId, fechaHora, "kiosko", resultado.decision);
        return calls.respuestaIgnorada(persona, resultado.previas, resultado.decision);
    }
    const { tipo, evaluacion, creada } = resultado;
    if (resultado.reetiquetada) await calls.auditarReetiquetado(resultado.reetiquetada);
    if (resultado.reemplazo) await calls.auditarReemplazo(resultado.reemplazo);
    const horaMarcada = (0, _utils1.horaCorta)(hora);
    if (persona.tipoPersona === "estudiantes" && creada.resultado === "tardanza" && deps.notificacionesService) {
        calls.despacharAlertaTardanza(persona, creada.minutosTardanza, horaMarcada).catch(()=>{});
    }
    return {
        registrada: true,
        mensaje: calls.mensajeDeResultado(persona.nombres, tipo, horaMarcada, evaluacion.resultado, evaluacion.minutosTardanza),
        nombreCompleto: persona.nombreCompleto,
        fotoUrl: persona.fotoUrl,
        tipo,
        resultado: creada.resultado,
        minutosTardanza: creada.minutosTardanza,
        hora: horaMarcada
    };
}
async function registrarDesdeReloj(deps, calls, persona, equipoId, fechaHora, minutosAntirrebote) {
    const fecha = fechaHora.slice(0, 10);
    const hora = fechaHora.slice(11, 19);
    const minutosEntreVias = await calls.minutosEntreVias();
    const turno = await calls.turnoDePersona(persona.personaId, persona.tipoPersona, fecha);
    const diaConClases = turno ? await calls.esDiaDeAsistencia(fecha, turno, persona.tipoPersona) : false;
    try {
        const resultado = await deps.repository.conBloqueoDelDia(persona.personaId, fecha, async (repositorio)=>{
            const previas = await repositorio.marcacionesDePersonaEnFecha(persona.personaId, fecha);
            if (previas.some((m)=>m.fechaHora === fechaHora)) {
                return {
                    estado: "duplicada"
                };
            }
            // El rebote es del dedo en el reloj. Una marca de otra vía la decide la ventana entre vías, que deja
            // rastro; si esa ventana está desactivada, el rebote sigue protegiendo. Con la salida ya registrada no
            // hace falta: la marca posterior solo actualiza la salida.
            const ultima = previas[previas.length - 1];
            if (ultima && !previas.some((m)=>m.tipo === "salida") && (ultima.origen === "biometrico" || minutosEntreVias === 0)) {
                const minutos = (0, _utils1.minutosEntre)(ultima.fechaHora, fechaHora);
                if (minutos >= 0 && minutos < minutosAntirrebote) {
                    return {
                        estado: "ignorada",
                        razon: "rebote"
                    };
                }
            }
            const decision = (0, _utils1.decidirMarca)({
                esEstudiante: false,
                previas,
                fechaHora,
                origen: "biometrico",
                minutosEntreVias
            });
            if (decision.accion === "ignorar") {
                return {
                    estado: "descartada",
                    decision
                };
            }
            if (!turno) {
                return {
                    estado: "sin_turno"
                };
            }
            const evaluacion = (0, _utils1.evaluarMarcacion)(decision.tipo, turno, hora, diaConClases);
            const reetiquetada = decision.accion === "registrar" && decision.reetiquetar ? await calls.reetiquetarEntradaComoSalida(repositorio, decision.reetiquetar, turno, diaConClases) : undefined;
            const { marcacion, reemplazo } = await calls.guardarMarca(repositorio, {
                personaId: persona.personaId,
                credencialId: null,
                turnoId: turno.id,
                tipo: decision.tipo,
                fechaHora,
                origen: "biometrico",
                resultado: evaluacion.resultado,
                minutosTardanza: evaluacion.minutosTardanza,
                equipoId
            }, decision.accion === "reemplazar" ? decision.marca : undefined);
            return {
                estado: "registrada",
                marcacion,
                reetiquetada,
                reemplazo
            };
        });
        if (resultado.estado === "descartada") {
            const { decision } = resultado;
            await calls.dejarRastroDeIgnorada(persona.personaId, fechaHora, "biometrico", decision);
            return {
                estado: "ignorada",
                razon: decision.razon
            };
        }
        if (resultado.estado === "registrada") {
            if (resultado.reetiquetada) await calls.auditarReetiquetado(resultado.reetiquetada);
            if (resultado.reemplazo) await calls.auditarReemplazo(resultado.reemplazo);
            return {
                estado: "registrada",
                marcacion: resultado.marcacion
            };
        }
        return resultado;
    } catch (error) {
        if ((0, _utils1.esViolacionUnica)(error)) return {
            estado: "duplicada"
        };
        throw error;
    }
}
async function autenticarCredencial(deps, codigo, pin) {
    const texto = codigo.trim();
    const conClave = (0, _clavemarcadoutil.esCodigoDeMarcado)(texto);
    const incorrecto = conClave ? _constants.MENSAJES_MARCACION.CODIGO_O_VERIFICACION_INCORRECTOS : _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO;
    const credencial = conClave ? await deps.repository.findCredencialPorClaveMarcado(texto) : await deps.repository.findCredencialPorCodigo(texto);
    if (!credencial || !credencial.pinHash && !credencial.verificacionHash) {
        throw new _common.BadRequestException(incorrecto);
    }
    // Bloqueada, ni la clave correcta sirve: así el bloqueo no permite seguir probando.
    if (credencial.segundosBloqueo > 0) {
        throw (0, _bloqueopinutil.errorPinBloqueado)(credencial.segundosBloqueo);
    }
    const conVerificacion = Boolean(credencial.verificacionHash) && credencial.verificacionHash === (0, _clavemarcadoutil.hashVerificacion)(credencial.personaId, pin);
    const conPin = !conClave && credencial.pinHash === (0, _utils.hashSha256)(pin);
    if (!conVerificacion && !conPin) {
        const segundos = await deps.repository.registrarPinFallido(credencial.id);
        if (segundos > 0) throw (0, _bloqueopinutil.errorPinBloqueado)(segundos);
        throw new _common.BadRequestException(incorrecto);
    }
    if (credencial.intentosFallidos > 0) {
        await deps.repository.limpiarIntentosPin(credencial.id);
    }
    const persona = await personaVigente(deps, credencial);
    if (!conVerificacion && persona.tipoPersona !== "estudiantes" && !await pinDePersonalHabilitado(deps)) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.USE_CODIGO_Y_VERIFICACION);
    }
    return {
        credencial,
        persona
    };
}
/**
 * Marca sin PIN quien se identifica con el carné (QR) o el DNI.
 * El estudiante lo hace salvo que la variable exija PIN. El docente siempre puede, igual que con el lector.
 * El código corto de 3 o 4 cifras sigue pidiendo verificación.
 */ async function personaPorQrODocumento(deps, codigo) {
    const texto = codigo.trim();
    if ((0, _clavemarcadoutil.esCodigoDeMarcado)(texto)) return null;
    const aceptar = async (persona, credencialId)=>{
        if (!persona.vigente) return null;
        if (persona.tipoPersona === "docentes") return {
            credencialId,
            persona
        };
        if (persona.tipoPersona === "estudiantes" && !await estudianteRequierePin(deps)) {
            return {
                credencialId,
                persona
            };
        }
        return null;
    };
    const carne = await deps.repository.findCredencialPorCarne(texto);
    if (carne) {
        return aceptar(await personaVigente(deps, carne), carne.id);
    }
    const deEstudiante = await deps.repository.findPersonaDeEstudiante(texto);
    const personaId = deEstudiante ?? await deps.repository.findPersonaIdPorDocumento(texto);
    if (personaId) {
        const persona = await deps.repository.findPersonaParaMarcar(personaId);
        const tipoPersona = persona?.tipoPersona;
        if (!persona || !tipoPersona) return null;
        const credencial = await deps.repository.findCredencialDePersona(personaId);
        return aceptar({
            ...persona,
            tipoPersona
        }, credencial?.id ?? null);
    }
    if (!/^\d{8,}$/.test(texto)) return null;
    const porDigitos = await deps.repository.findCredencialPorDigitosDelCarne(texto);
    if (!porDigitos) return null;
    return aceptar(await personaVigente(deps, porDigitos), porDigitos.id);
}
async function estudianteRequierePin(deps) {
    const { codigo, porDefecto } = _constants.VARIABLE_ESTUDIANTE_REQUIERE_PIN;
    return await deps.variablesService.getValor(codigo, porDefecto) === "true";
}
async function identificarCodigoEnKiosko(deps, llaveEquipo, codigo) {
    const { equipo } = await deps.equiposService.validarKiosko(llaveEquipo);
    const deSesiones = equipo?.proposito === _sesionesclaseconstants.PROPOSITO_EQUIPO_SESIONES;
    if (!equipo || !deSesiones && equipo.proposito !== _constants.PROPOSITO_EQUIPO_MARCACION) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.EQUIPO_NO_AUTORIZADO);
    }
    const texto = codigo.trim();
    const credencial = (0, _clavemarcadoutil.esCodigoDeMarcado)(texto) ? await deps.repository.findCredencialPorClaveMarcado(texto) : null;
    if (!credencial) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.CODIGO_DE_MARCADO_INCORRECTO);
    }
    if (credencial.segundosBloqueo > 0) {
        throw (0, _bloqueopinutil.errorPinBloqueado)(credencial.segundosBloqueo);
    }
    const persona = await personaVigente(deps, credencial);
    const permitido = deSesiones ? persona.tipoPersona === "docentes" : (0, _utils1.equipoPermite)(equipo.usuariosPermitidos, persona.tipoPersona);
    if (!permitido) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.EQUIPO_EQUIVOCADO);
    }
    return {
        nombreCompleto: persona.nombreCompleto,
        funcion: persona.tipoPersona === "docentes" ? "Docente" : "Personal",
        fotoUrl: persona.fotoUrl,
        longitudVerificacion: credencial.longitudVerificacion ?? 1
    };
}
async function personaVigente(deps, credencial) {
    const vencida = credencial.venceEn !== null && credencial.venceEn < (0, _utils1.ahoraEnColegio)().fecha;
    if (!credencial.activa || vencida) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.CREDENCIAL_INACTIVA);
    }
    const persona = await deps.repository.findPersonaParaMarcar(credencial.personaId);
    if (!persona || !persona.tipoPersona || !persona.vigente) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.CREDENCIAL_INACTIVA);
    }
    return {
        ...persona,
        tipoPersona: persona.tipoPersona
    };
}
async function pinDePersonalHabilitado(deps) {
    const { codigo, porDefecto } = _clavemarcadoutil.VARIABLES_CLAVE_MARCADO.PIN_PERSONAL;
    return await deps.variablesService.getValor(codigo, porDefecto) !== "false";
}
async function registrarManual(deps, calls, dto, actorId, ip) {
    const observacion = dto.observacion?.trim();
    if (!observacion) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.OBSERVACION_REQUERIDA);
    }
    if (!(0, _utils1.esHoraValida)(dto.hora)) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.HORA_INVALIDA);
    }
    const ahora = (0, _utils1.ahoraEnColegio)();
    const fecha = dto.fecha ?? ahora.fecha;
    if (fecha > ahora.fecha || fecha === ahora.fecha && dto.hora > (0, _utils1.horaCorta)(ahora.hora)) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.FECHA_FUTURA);
    }
    const persona = await deps.repository.findPersonaParaMarcar(dto.personaId);
    if (!persona || !persona.tipoPersona || !persona.vigente) {
        throw new _common.NotFoundException(_constants.MENSAJES_MARCACION.PERSONA_NO_ENCONTRADA);
    }
    const esEstudiante = persona.tipoPersona === "estudiantes";
    if (esEstudiante && dto.tipo === "salida") {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.SOLO_ENTRADA_ESTUDIANTES);
    }
    await calls.exigirMatriculaSiEstudiante(persona);
    const turno = await calls.turnoDePersona(persona.personaId, persona.tipoPersona, fecha);
    const diaConClases = turno ? await calls.esDiaDeAsistencia(fecha, turno, persona.tipoPersona) : false;
    const { creada, reetiquetada, reemplazo } = await deps.repository.conBloqueoDelDia(persona.personaId, fecha, async (repositorio)=>{
        const previas = await repositorio.marcacionesDePersonaEnFecha(persona.personaId, fecha);
        const fechaHora = `${fecha} ${dto.hora}:00`;
        // La entrada es la hora más temprana y la salida la más tarde: solo así se acepta otra del mismo tipo.
        const mismoTipo = previas.find((m)=>m.tipo === dto.tipo);
        const mejora = mismoTipo !== undefined && !esEstudiante && (dto.tipo === "salida" ? fechaHora > mismoTipo.fechaHora : fechaHora < mismoTipo.fechaHora);
        if (mismoTipo && !mejora) {
            throw new _common.ConflictException(dto.tipo === "entrada" ? (0, _constants.mensajeYaMarcoEntrada)((0, _utils1.horaDeFechaHora)(mismoTipo.fechaHora)) : _constants.MENSAJES_MARCACION.YA_MARCO_SALIDA);
        }
        calls.exigirOrdenDelDia(dto.tipo, fechaHora, previas);
        const turnoVigente = calls.exigirTurno(turno);
        const evaluacion = (0, _utils1.evaluarMarcacion)(dto.tipo, turnoVigente, dto.hora, diaConClases);
        // Entrada más temprana sin salida guardada (p. ej. solo marcó al irse): la anterior pasa a ser la salida.
        const pasaASalida = mejora && dto.tipo === "entrada" && !previas.some((m)=>m.tipo === "salida") ? mismoTipo : undefined;
        const reetiquetada = pasaASalida ? await calls.reetiquetarEntradaComoSalida(repositorio, pasaASalida, turnoVigente, diaConClases) : undefined;
        const { marcacion, reemplazo } = await calls.guardarMarca(repositorio, {
            personaId: persona.personaId,
            credencialId: null,
            turnoId: turnoVigente.id,
            tipo: dto.tipo,
            fechaHora,
            origen: "manual",
            resultado: evaluacion.resultado,
            minutosTardanza: evaluacion.minutosTardanza,
            observacion,
            registradaPorId: actorId
        }, mejora && !pasaASalida ? mismoTipo : undefined);
        return {
            creada: marcacion,
            reetiquetada,
            reemplazo
        };
    });
    const autor = {
        actorId,
        sustento: observacion,
        ip
    };
    if (reetiquetada) await calls.auditarReetiquetado(reetiquetada, autor);
    if (reemplazo) await calls.auditarReemplazo(reemplazo, autor);
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "crear",
        tabla: "marcaciones",
        registroId: creada.id,
        valorNuevo: {
            personaId: persona.personaId,
            tipo: dto.tipo,
            fechaHora: creada.fechaHora,
            resultado: creada.resultado,
            origen: "manual",
            observacion
        },
        direccionIp: ip
    });
    return creada;
}
async function justificar(deps, id, dto, actorId, ip) {
    const motivo = dto.motivo?.trim();
    if (!motivo) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.MOTIVO_JUSTIFICACION_REQUERIDO);
    }
    const marcacion = await deps.repository.findById(id);
    if (!marcacion) {
        throw new _common.NotFoundException(_constants.MENSAJES_MARCACION.MARCACION_NO_ENCONTRADA);
    }
    if (marcacion.resultado !== "tardanza" && marcacion.resultado !== "salida_anticipada") {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.NO_JUSTIFICABLE);
    }
    if (marcacion.justificada) {
        throw new _common.ConflictException(_constants.MENSAJES_MARCACION.YA_JUSTIFICADA);
    }
    const actualizada = await deps.repository.justificar(id, motivo, actorId);
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla: "marcaciones",
        registroId: id,
        valorAnterior: {
            justificada: false
        },
        valorNuevo: {
            justificada: true,
            motivo,
            resultado: actualizada.resultado
        },
        direccionIp: ip
    });
    return actualizada;
}

//# sourceMappingURL=marcar-en-kiosko.js.map