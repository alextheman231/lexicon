FROM ghcr.io/pnpm/pnpm:latest
RUN ["pnpm", "runtime", "set", "node", "26", "-g"]

ARG GITHUB_SHA=unknown
ENV GITHUB_SHA=${GITHUB_SHA}
ENV VITE_SENTRY_RELEASE=${GITHUB_SHA}

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches ./patches

COPY apps/back-end/dist ./apps/back-end/dist
COPY apps/back-end/templates ./apps/back-end/templates
COPY apps/back-end/migrations ./apps/back-end/migrations
COPY apps/back-end/public ./apps/back-end/public
COPY apps/back-end/package.json ./apps/back-end/package.json

COPY packages/models/dist ./packages/models/dist
COPY packages/models/package.json ./packages/models/package.json

RUN ["curl", "-fsSL", "https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem", "-o", "apps/back-end/aws-rds-global-bundle.pem"]

RUN ["pnpm", "install", "--prod", "--frozen-lockfile"]

EXPOSE 8080

CMD ["pnpm", "--dir", "apps/back-end", "run", "start"]
