# syntax=docker/dockerfile:1

# ==========================================
# Etapa 0: Base compartida con pnpm activado
# ==========================================
FROM node:22-alpine AS base

WORKDIR /app

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.26.0 --activate

# ==========================================
# Etapa 1: Dependencias (con caché BuildKit)
# ==========================================
FROM base AS dependencies

COPY package.json pnpm-lock.yaml ./

RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile

# ==========================================
# Etapa 2: Construcción (hereda node_modules sin copiarlos)
# ==========================================
FROM dependencies AS builder

COPY . .

RUN pnpm build

# ==========================================
# Etapa 3: Imagen de Producción (Runner)
# ==========================================
FROM base AS runner

ENV NODE_ENV=production

# Instalar netcat-openbsd (espera de PostgreSQL) y su-exec (ejecución como usuario no-root node)
RUN apk add --no-cache netcat-openbsd su-exec poppler-utils

# Copiar dependencias una sola vez hacia la imagen final
COPY --from=dependencies /app/node_modules ./node_modules

# Copiar artefactos de compilación y archivos necesarios en runtime/entrypoint
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/drizzle.config.ts ./drizzle.config.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json
COPY --from=builder /app/src/core/database/procedures ./src/core/database/procedures
COPY --from=builder /app/src/core/database/apply-procedures.ts ./src/core/database/apply-procedures.ts
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

RUN chmod +x /usr/local/bin/docker-entrypoint.sh && \
    mkdir -p /app/uploads /app/logs && \
    chown -R node:node /app/uploads /app/logs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT:-3000}/api/health" >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "dist/main.js"]
