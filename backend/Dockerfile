FROM oven/bun:1.2-alpine AS base
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY tsconfig.json ./
COPY src ./src

ENV PORT=4000
EXPOSE 4000

CMD ["bun", "run", "src/index.ts"]
