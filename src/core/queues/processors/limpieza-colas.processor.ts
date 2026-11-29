import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { type Job } from "bullmq";
import { LimpiezaColasService } from "../limpieza-colas.service";
import { JOB_LIMPIAR_COLAS, QUEUES } from "../queues.constants";

@Processor(QUEUES.MANTENIMIENTO)
export class LimpiezaColasProcessor extends WorkerHost {
  private readonly logger = new Logger(LimpiezaColasProcessor.name);

  constructor(private readonly limpiezaColasService: LimpiezaColasService) {
    super();
  }

  async process(job: Job): Promise<void> {
    if (job.name === JOB_LIMPIAR_COLAS) {
      await this.limpiezaColasService.ejecutarMantenimientoDiario();
      return;
    }
    this.logger.warn(`Trabajo desconocido en cola de mantenimiento: ${job.name}`);
  }
}
