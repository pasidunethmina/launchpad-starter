# launchpad-starter

A tiny web service that is the starting point for LaunchPad services.

## What it offers

One web page that says hello and shows the name of the container it is running in. The same page appears at every address.

## Open the running service

The service runs inside the Kubernetes cluster, so open a tunnel to it first:

```sh
kubectl port-forward service/launchpad-starter 8080:80
```

Then go to <http://localhost:8080>. Press Ctrl+C to close the tunnel.

## Run it on your computer

You need Node.js 26.

```sh
npm start
```

Then go to <http://localhost:8080>. Press Ctrl+C to stop it.
