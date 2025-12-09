FROM node:18-alpine AS development

WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-workspace.yaml turbo.json ./

COPY apps ./apps
COPY packages ./packages

RUN find . -name "node_modules" -type d -prune -exec rm -rf '{}' + && \
    pnpm install

CMD ["pnpm", "--filter", "notifications-service", "run", "start:dev"]
