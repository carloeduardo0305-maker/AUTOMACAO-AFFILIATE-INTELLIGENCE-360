FROM node:24.22.3-bookworm-slim AS source
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN corepack enable

FROM source AS build-web
RUN corepack install && pnpm install --frozen-lockfile && pnpm --filter @ai360/web build \
    && rm -rf node_modules /root/.local/share/pnpm/store

FROM source AS build-worker
RUN corepack install && pnpm --filter @ai360/worker... install --frozen-lockfile \
    && pnpm --filter @ai360/worker build && rm -rf node_modules /root/.local/share/pnpm/store

FROM node:24.22.3-bookworm-slim AS web
WORKDIR /app
ENV NODE_ENV=production APP_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build-web --chown=node:node /app/apps/web/.next/standalone/ ./
COPY --from=build-web --chown=node:node /app/apps/web/.next/static/ ./apps/web/.next/static/
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]

FROM node:24.22.3-bookworm-slim AS worker
WORKDIR /app
ENV NODE_ENV=production APP_ENV=production WORKER_HEALTH_HOST=0.0.0.0 PORT=3001
COPY --from=build-worker --chown=node:node /app/apps/worker/dist/main.mjs ./main.mjs
USER node
EXPOSE 3001
CMD ["node", "main.mjs"]
