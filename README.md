# LaunchPad starter

[![CI](https://github.com/pasidunethmina/launchpad-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/pasidunethmina/launchpad-starter/actions/workflows/ci.yml)

A tiny Node.js web service, packaged as a container. It serves one page that says hello and shows the name of the machine or container it is running on.

It is the first service in LaunchPad, a learning project to build a self-service developer portal. It has no dependencies beyond Node.js itself.

## Run it with Docker

You don't need the code or Node.js for this, only Docker.

```sh
docker run -d --rm --name launchpad-starter -p 8080:8080 ghcr.io/pasidunethmina/launchpad-starter:latest
```

Open http://localhost:8080. To stop it:

```sh
docker stop launchpad-starter
```

## Run it from the code

You need Git and Node.js 26.

```sh
git clone https://github.com/pasidunethmina/launchpad-starter.git
cd launchpad-starter
npm start
```

Open http://localhost:8080, and press Ctrl+C to stop. The app listens on port 8080 unless you set the `PORT` environment variable.

## Test it

```sh
npm test
```

The test starts the app on port 18081, loads the page and checks that it says hello.

## Build the image yourself

```sh
docker build -t launchpad-starter .
```

## What happens on every push

[GitHub Actions](.github/workflows/ci.yml) runs three jobs, each only if the one before it passed:

1. **test** runs `npm test`. This happens on every branch.
2. **image** builds the container image and uploads it to GitHub Container Registry. This happens only on `main`.
3. **deploy** writes the new image version into `k8s/deployment.yaml` and commits it. This happens only on `main`.

[Argo CD](argocd/application.yaml) watches the `k8s` folder and deploys that commit to the Kubernetes cluster. Because the pipeline adds a commit, run `git pull` before you start your next change.

Each image gets two tags:

| Tag | Points to |
|---|---|
| `latest` | The newest build from `main` |
| The full commit ID | The build from that exact commit |

## Files

| File | Purpose |
|---|---|
| `server.js` | The app |
| `server.test.js` | The test |
| `package.json` | The app's name, version and commands |
| `Dockerfile` | The recipe for the container image |
| `.github/workflows/ci.yml` | The pipeline |
| `k8s/` | What runs in Kubernetes |
| `argocd/application.yaml` | Tells Argo CD what to deploy and where |
| `catalog-info.yaml` | Describes the service to Backstage |
| `docs/` and `mkdocs.yml` | The docs shown in Backstage |
