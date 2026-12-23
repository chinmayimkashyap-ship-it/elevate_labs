# Stage 1: run the tests. If they fail, the image build fails.
FROM node:20-alpine AS test
WORKDIR /app
COPY package.json ./
COPY app.js server.js ./
COPY public ./public
COPY test ./test
RUN npm test

# Stage 2: the small image that actually gets deployed.
# It copies files FROM the test stage, so it can never be built unless tests pass.
FROM node:20-alpine AS runtime
WORKDIR /app

ARG BUILD_NUMBER=local
ARG GIT_COMMIT_SHORT=unknown
ARG BUILD_TIME=unknown
ARG BUILT_BY=docker
ENV BUILD_NUMBER=$BUILD_NUMBER GIT_COMMIT_SHORT=$GIT_COMMIT_SHORT BUILD_TIME=$BUILD_TIME BUILT_BY=$BUILT_BY NODE_ENV=production

COPY --from=test /app/package.json ./
COPY --from=test /app/app.js /app/server.js ./
COPY --from=test /app/public ./public

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "server.js"]
