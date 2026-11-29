import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PROVEEDOR_IA } from "./constants";
import { IaService } from "./ia.service";
import type { ProveedorIa } from "./interfaces";
import { ProveedorGeminiDirecto, ProveedorVercelGateway } from "./providers";

@Global()
@Module({
  providers: [
    ProveedorVercelGateway,
    ProveedorGeminiDirecto,
    {
      provide: PROVEEDOR_IA,
      inject: [ConfigService, ProveedorGeminiDirecto, ProveedorVercelGateway],
      useFactory: (
        configService: ConfigService,
        gemini: ProveedorGeminiDirecto,
        gateway: ProveedorVercelGateway,
      ): ProveedorIa => {
        const preferencia = configService.get<string>("IA_PROVEEDOR", "").trim().toLowerCase();
        if (preferencia === "gemini") return gemini;
        if (preferencia === "gateway" || preferencia === "vercel") return gateway;
        return gateway.estaConfigurado() ? gateway : gemini;
      },
    },
    IaService,
  ],
  exports: [IaService, PROVEEDOR_IA],
})
export class IaModule {}
