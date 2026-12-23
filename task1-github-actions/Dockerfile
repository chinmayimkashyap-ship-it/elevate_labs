# Small, production-only image
FROM node:20-alpine

WORKDIR /app

# Build info passed in by GitHub Actions (shown on the web page)
ARG GIT_SHA=local
ARG BUILD_TIME=unknown
ARG BUILT_BY=docker
ENV GIT_SHA=$GIT_SHA BUILD_TIME=$BUILD_TIME BUILT_BY=$BUILT_BY NODE_ENV=production

COPY package.json ./
COPY app.js server.js ./
COPY public ./public

# Don't run as root
USER node

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]
