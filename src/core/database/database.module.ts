import { Global, Inject, Logger, Module, OnApplicationShutdown } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { DRIZZLE, PG_POOL } from "./database.constants";
import * as schema from "./schema";
import { topeDelPool } from "./tope-pool";

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): Pool => {
        const logger = new Logger("DatabaseModule");
        const connectionString = configService.getOrThrow<string>("DATABASE_URL");
        const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
        const sslDeshabilitado = /[?&]sslmode=disable(?:&|$)/i.test(connectionString);

        const maxPool = topeDelPool(connectionString, configService.get("DB_POOL_MAX"));
        const statementTimeoutMs = configService.get<number>("DB_STATEMENT_TIMEOUT_MS", 30_000);
        const pool = new Pool({
          connectionString,
          // Supabase exige SSL; en local o con sslmode=disable (ej. Docker interno) no
          ssl: isLocal || sslDeshabilitado ? false : { rejectUnauthorized: false },
          max: maxPool,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 10_000,
          statement_timeout: statementTimeoutMs,
          keepAlive: true,
          keepAliveInitialDelayMillis: 10_000,
        });

        pool.on("error", (err) => {
          logger.warn(`Error en conexión con PostgreSQL: ${err.message}`);
        });

        return pool;
      },
    },
    {
      provide: DRIZZLE,
      inject: [PG_POOL],
      useFactory: (pool: Pool) => drizzle(pool, { schema, casing: "snake_case" }),
    },
  ],
  exports: [PG_POOL, DRIZZLE],
})
export class DatabaseModule implements OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseModule.name);

  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onApplicationShutdown() {
    await this.pool.end();
    this.logger.log("Desconectado de PostgreSQL");
  }
}
