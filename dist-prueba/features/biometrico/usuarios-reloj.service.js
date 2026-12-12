"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UsuariosRelojService", {
    enumerable: true,
    get: function() {
        return UsuariosRelojService;
    }
});
const _common = require("@nestjs/common");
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
const LIMITE_POR_DEFECTO = 25;
const paginar = (todos, pagina, limite)=>({
        datos: todos.slice((pagina - 1) * limite, pagina * limite),
        total: todos.length,
        pagina,
        limite,
        totalPaginas: Math.max(1, Math.ceil(todos.length / limite))
    });
let UsuariosRelojService = class UsuariosRelojService {
    /** Recibe la foto completa del reloj. Una lista vacía significa que el programa no pudo leerlo: no marca a nadie. */ async recibirFoto(dto) {
        const relojSerie = dto.relojSerie.trim().slice(0, 100);
        const usuarios = (0, _utils.normalizarUsuariosReloj)(dto.usuarios);
        if (usuarios.length === 0) {
            return {
                recibidos: 0,
                nuevos: 0,
                actualizados: 0,
                yaNoEstan: 0
            };
        }
        const resultado = await this.repository.guardarFoto(relojSerie, usuarios);
        return {
            recibidos: usuarios.length,
            ...resultado
        };
    }
    armar(fila) {
        const puntajeNombre = (0, _utils.puntajeDeUsuarioReloj)(fila);
        return {
            relojSerie: fila.relojSerie,
            codigo: fila.codigo,
            nombreReloj: fila.nombre === "" ? null : fila.nombre,
            privilegio: fila.privilegio,
            habilitado: fila.habilitado,
            enReloj: fila.enReloj,
            vistoEn: fila.vistoEn,
            persona: fila.persona,
            puntajeNombre,
            estado: (0, _utils.estadoDeUsuarioReloj)(fila, puntajeNombre)
        };
    }
    async listar(q) {
        const pagina = q.pagina ?? 1;
        const limite = q.limite ?? LIMITE_POR_DEFECTO;
        const relojSerie = q.relojSerie?.trim() || undefined;
        const busqueda = q.busqueda?.trim() || undefined;
        const estado = q.estado ?? "todos";
        if (estado === "persona_sin_reloj") {
            if (!await this.repository.hayFoto(relojSerie)) return paginar([], pagina, limite);
            const personas = await this.repository.personasConCodigoSinReloj(relojSerie, busqueda);
            return paginar(personas.map((p)=>({
                    relojSerie: relojSerie ?? null,
                    codigo: p.codigo,
                    nombreReloj: null,
                    privilegio: 0,
                    habilitado: true,
                    enReloj: false,
                    vistoEn: null,
                    persona: p.persona,
                    puntajeNombre: null,
                    estado: "persona_sin_reloj"
                })), pagina, limite);
        }
        const filas = (await this.repository.listarConPersona({
            relojSerie,
            busqueda
        })).map((f)=>this.armar(f));
        return paginar(estado === "todos" ? filas : filas.filter((f)=>f.estado === estado), pagina, limite);
    }
    async resumen(q) {
        const relojSerie = q.relojSerie?.trim() || undefined;
        const [filas, hayFoto, personasSinCodigo, ultimaLectura] = await Promise.all([
            this.repository.listarConPersona({
                relojSerie
            }),
            this.repository.hayFoto(relojSerie),
            this.repository.contarPersonasSinCodigo(),
            this.repository.ultimaLectura()
        ]);
        const cuenta = {
            coincide: 0,
            sin_persona: 0,
            no_coincide: 0,
            deshabilitado: 0,
            fuera_del_reloj: 0
        };
        for (const f of filas)cuenta[this.armar(f).estado]++;
        const personasSinReloj = hayFoto ? (await this.repository.personasConCodigoSinReloj(relojSerie)).length : 0;
        return {
            totalUsuarios: filas.length,
            coinciden: cuenta.coincide,
            sinPersona: cuenta.sin_persona,
            noCoinciden: cuenta.no_coincide,
            deshabilitados: cuenta.deshabilitado,
            fueraDelReloj: cuenta.fuera_del_reloj,
            personasSinReloj,
            personasSinCodigo,
            ultimaLectura
        };
    }
    async personasSinCodigo(q) {
        const pagina = q.pagina ?? 1;
        const limite = q.limite ?? LIMITE_POR_DEFECTO;
        const { datos, total } = await this.repository.personasSinCodigo(q.busqueda?.trim() || undefined, pagina, limite);
        return {
            datos,
            total,
            pagina,
            limite,
            totalPaginas: Math.max(1, Math.ceil(total / limite))
        };
    }
    constructor(repository){
        this.repository = repository;
    }
};
UsuariosRelojService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.UsuariosBiometricoRepository === "undefined" ? Object : _repositories.UsuariosBiometricoRepository
    ])
], UsuariosRelojService);

//# sourceMappingURL=usuarios-reloj.service.js.map