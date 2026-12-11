import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from "@nestjs/common";
import { Request, Response } from "express";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger("HTTP");

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const { method, originalUrl, ip } = req;
    const startTime = Date.now();
    // Los streams SSE emiten latidos periódicos; omitimos su log en cada emisión para no llenar la consola.
    const esStreamSse = originalUrl.includes("/stream");

    return next.handle().pipe(
      tap({
        next: () => {
          if (esStreamSse) return;
          const duration = Date.now() - startTime;
          const statusCode = res.statusCode;
          this.logger.log(`${method} ${originalUrl} ${statusCode} - ${duration}ms [${ip}]`);
        },
        error: (error: Error & { status?: number }) => {
          const duration = Date.now() - startTime;
          const statusCode = error.status || 500;
          this.logger.error(
            `${method} ${originalUrl} ${statusCode} - ${duration}ms [${ip}] - Error: ${error.message}`,
          );
        },
      }),
    );
  }
}
