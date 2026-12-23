# ☕ Chai Break — CI/CD with GitHub Actions + Docker Hub

A tiny Node.js web app that shows **which commit is live**. Every push to `main`
runs a 3-stage pipeline:

```
push to main ─► 1. Taste test ─► 2. Brew & ship image ─► 3. Sip check
                (npm test on       (docker build +        (pull the image from
                 Node 20 & 22)      push to Docker Hub)     Docker Hub, run it, curl it)
```

The commit ID and build time are stamped into the image, so when you run the
image you can *see* that the pipeline deployed your latest change.

## Files

| File | What it does |
|---|---|
| `app.js` / `server.js` | The web app (no dependencies, plain Node) |
| `public/index.html` | The page you see in the browser |
| `test/app.test.js` | 5 tests using Node's built-in test runner |
| `Dockerfile` | Builds a small `node:20-alpine` image |
| `../.github/workflows/main.yml` | The CI/CD pipeline (at the repo root, because GitHub only reads workflows from there) |

## Run locally

```
npm test
npm start          # open http://localhost:3000
```

## Run the deployed image

```
docker run -p 3000:3000 <your-dockerhub-username>/chai-break:latest
```

## Secrets needed (GitHub → Settings → Secrets and variables → Actions)

- `DOCKERHUB_USERNAME` – your Docker Hub username
- `DOCKERHUB_TOKEN` – a Docker Hub access token (Read & Write)
