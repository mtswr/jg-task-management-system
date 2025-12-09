FROM node:22-slim AS development

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json ./

COPY apps/web ./apps/web
COPY packages ./packages

RUN npm install -g pnpm@9.0.0 && \
    pnpm install --filter web... --frozen-lockfile

CMD ["sh", "-c", "cd apps/web && pnpm run dev -- --host 0.0.0.0"]
