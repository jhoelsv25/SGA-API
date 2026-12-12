import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AuditService } from "../../common/services/audit.service";
import { LimpiezaColasService } from "./limpieza-colas.service";
import { AuditProcessor } from "./processors/audit.processor";
import { LimpiezaColasProcessor } from "./processors/limpieza-colas.processor";
import {
  QUEUES,
  RETENCION_COMPLETADOS_DEFECTO,
  RETENCION_FALLIDOS_DEFECTO,
} from "./queues.constants";

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const redisUrl = configService.get<string>("REDIS_URL", "redis://localhost:6379");
        return {
          connection: {
            url: redisUrl,
            // Upstash: el usuario no tiene permiso para INFO (ready check de ioredis)
            enableReadyCheck: false,
            // BullMQ ejecuta INFO para validar la versión; Upstash lo deniega a este usuario
            skipVersionCheck: true,
          },
          defaultJobOptions: {
            removeOnComplete: RETENCION_COMPLETADOS_DEFECTO,
            removeOnFail: RETENCION_FALLIDOS_DEFECTO,
          },
        };
      },
    }),
    BullModule.registerQueue({
      name: QUEUES.AUDIT,
    }),
    BullModule.registerQueue({
      name: QUEUES.NOTIFICATIONS,
    }),
    BullModule.registerQueue({
      name: QUEUES.MANTENIMIENTO,
    }),
  ],

  providers: [AuditProcessor, AuditService, LimpiezaColasService, LimpiezaColasProcessor],
  exports: [BullModule],
})
export class QueuesModule {}
