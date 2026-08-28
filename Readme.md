# 🚀 Simple Node.js Application (Docker Container)

## 📋 Context & Purpose
This application was created to serve as the core containerized microservice image (`salehktk005/simple-node-app:v1`) for the Week 3 Kubernetes task. 

> ⚠️ **Deployment Error Resolution**:
> Initially, there was no container image available for the Kubernetes deployment manifests, resulting in `ErrImageNeverPull` / `ImagePullBackOff` pod errors. 
> To solve this:
> 1. We built this custom Node.js application utilizing native HTTP modules with environment-driven port configuration.
> 2. Implemented a `/health` endpoint for Kubernetes liveness & readiness probes.
> 3. Packaged the app into a lightweight Docker image (`salehktk005/simple-node-app:v1`).
> 4. Pushed the image to Docker Hub under `salehktk005/simple-node-app:v1` and loaded it into Minikube.

---

## ✨ Application Features
- **Zero External Dependencies**: Powered entirely by native Node.js `http` module.
- **Dynamic Configuration**: Responds to `process.env.PORT`, `process.env.SERVICE_NAME`, `process.env.APP_ENV`, `process.env.BACKEND_URL`, and `process.env.API_KEY`.
- **Health Checks**: Provides a dedicated `/health` route returning HTTP 200 JSON status for Kubernetes probes.
- **Microservice Dashboard**: Renders a dark-themed, responsive Web UI displaying runtime environment details.

---

## 📂 Project Structure
```text
app/
├── app.js               # Node.js server entrypoint
├── dockerfile           # Lightweight Alpine Dockerfile
├── docker-compose.yml   # Docker Compose definition
├── package.json         # Package configuration
└── Readme.md            # App documentation
```

---

## 🛠️ Instructions to Build and Push to Docker Hub

### 1. Build Docker Image
```bash
docker build -t salehktk005/simple-node-app:v1 .
```

### 2. Run Locally with Docker
```bash
docker run -d -p 3000:3000 -e PORT=3000 -e SERVICE_NAME=frontend --name node-app-test salehktk005/simple-node-app:v1
```

### 3. Push to Docker Hub
```bash
docker login
docker push salehktk005/simple-node-app:v1
```

### 4. Load Image into Minikube (Alternative to Docker Hub pull)
```bash
minikube image build -t salehktk005/simple-node-app:v1 .
# OR
minikube image load salehktk005/simple-node-app:v1
```
