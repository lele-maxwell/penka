# penka-app: the PWA, built with Node, served by Caddy.
# Base images are pinned to exact versions; Dependabot proposes updates.

# 1. Build the web files.
FROM node:22.23.5-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG VERSION=dev
ENV EXPO_PUBLIC_VERSION=$VERSION
RUN npm run build:web

# 2. Serve them. Only Caddy and the built files end up in the final image.
FROM caddy:2.11.9-alpine
RUN addgroup -S penka && adduser -S -G penka penka \
 && mkdir -p /data /config && chown -R penka:penka /data /config
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER penka
EXPOSE 8080
