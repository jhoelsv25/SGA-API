"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionesRealtimeEmitter", {
    enumerable: true,
    get: function() {
        return NotificacionesRealtimeEmitter;
    }
});
const _common = require("@nestjs/common");
const _rxjs = require("rxjs");
const _operators = require("rxjs/operators");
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
let NotificacionesRealtimeEmitter = class NotificacionesRealtimeEmitter {
    emit(notificacion) {
        this.events$.next({
            usuarioId: notificacion.usuarioId,
            notificacion
        });
    }
    getStream(usuarioId) {
        const notifications$ = this.events$.asObservable().pipe((0, _operators.filter)((e)=>e.usuarioId === usuarioId), (0, _operators.map)((e)=>({
                data: e.notificacion,
                type: "notificacion"
            })));
        const heartbeat$ = (0, _rxjs.interval)(25000).pipe((0, _operators.map)(()=>({
                data: {
                    ping: true,
                    timestamp: new Date().toISOString()
                },
                type: "ping"
            })));
        return (0, _rxjs.merge)(notifications$, heartbeat$);
    }
    constructor(){
        this.events$ = new _rxjs.Subject();
    }
};
NotificacionesRealtimeEmitter = _ts_decorate([
    (0, _common.Injectable)()
], NotificacionesRealtimeEmitter);

//# sourceMappingURL=notificaciones-realtime-emitter.service.js.map