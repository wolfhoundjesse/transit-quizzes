FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM build AS checks
RUN npm test

FROM nginxinc/nginx-unprivileged:stable-alpine AS web
ARG REVISION=unknown
LABEL org.opencontainers.image.title="Transit Quizzes" \
      org.opencontainers.image.revision=$REVISION
COPY docker/site.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
