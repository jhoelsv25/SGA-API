import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { FeriadosController } from "./feriados.controller";
import { FeriadosRepository } from "./feriados.repository";
import { FeriadosService } from "./feriados.service";

@Module({
  controllers: [FeriadosController],
  providers: [FeriadosService, FeriadosRepository, AuditService],
})
export class FeriadosModule {}
