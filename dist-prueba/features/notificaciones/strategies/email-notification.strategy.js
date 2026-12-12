"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EmailNotificationStrategy", {
    enumerable: true,
    get: function() {
        return EmailNotificationStrategy;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _notificacionesrepository = require("../repositories/notificaciones.repository");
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
let EmailNotificationStrategy = class EmailNotificationStrategy {
    async enviar(params) {
        const contacto = await this.repository.findDatosContactoUsuario(params.usuarioId);
        const destinoEmail = contacto?.correo;
        if (!destinoEmail) {
            this.logger.debug(`[Email Strategy] El usuario ${params.usuarioId} (${contacto?.nombreCompleto || "Desconocido"}) no tiene correo registrado. Omitiendo email.`);
            return;
        }
        const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #7A1228; color: #ffffff; padding: 18px 24px;">
          <h2 style="margin: 0; font-size: 18px;">I.E. De Mujeres Nuestra Señora del Carmen</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #fde68a;">Sistema de Gestión Académica (SGA)</p>
        </div>
        <div style="padding: 24px; color: #1e293b;">
          <h3 style="margin-top: 0; color: #7A1228;">${params.titulo}</h3>
          <p style="font-size: 14px; line-height: 1.6;">Estimado(a) <strong>${contacto.nombreCompleto}</strong>,</p>
          <p style="font-size: 14px; line-height: 1.6; background-color: #f8fafc; padding: 14px; border-left: 4px solid #7A1228; border-radius: 4px;">
            ${params.mensaje}
          </p>
          ${params.enlaceUrl ? `<div style="margin-top: 20px;">
                   <a href="${params.enlaceUrl}" style="background-color: #7A1228; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: bold; display: inline-block;">
                     Ver en la plataforma
                   </a>
                 </div>` : ""}
          <p style="font-size: 12px; color: #64748b; margin-top: 24px;">
            Este es un aviso automático institucional. No responda a este correo electrónico.
          </p>
        </div>
      </div>
    `;
        const resendApiKey = this.configService?.get("RESEND_API_KEY") || process.env.RESEND_API_KEY;
        if (resendApiKey) {
            try {
                const res = await fetch("https://api.resend.com/emails", {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${resendApiKey}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        from: "SGA Colegio <notificaciones@colegio.edu.pe>",
                        to: [
                            destinoEmail
                        ],
                        subject: params.titulo,
                        html: htmlContent
                    })
                });
                if (res.ok) {
                    this.logger.log(`[Email Strategy] Correo enviado vía Resend a ${destinoEmail}`);
                    return;
                }
            } catch (err) {
                this.logger.error(`Error enviando correo con Resend: ${err.message}`);
            }
        }
        this.logger.log(`[Email Strategy] Despacho preparado para ${contacto.nombreCompleto} <${destinoEmail}>: "${params.titulo}"`);
    }
    constructor(repository, configService){
        this.repository = repository;
        this.configService = configService;
        this.canal = "email";
        this.logger = new _common.Logger(EmailNotificationStrategy.name);
    }
};
EmailNotificationStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _notificacionesrepository.NotificacionesRepository === "undefined" ? Object : _notificacionesrepository.NotificacionesRepository,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], EmailNotificationStrategy);

//# sourceMappingURL=email-notification.strategy.js.map