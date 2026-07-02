# 🚀 Simple Node App
A minimal web application built using native **Node.js** HTTP modules, styled with elegant CSS, and configured for seamless containerization and CI/CD pipelines.

## ✨ Features
- **Zero External Dependencies**: Built entirely with Node.js built-in HTTP modules.
- **Modern UI**: Beautiful landing page with responsive design, gradients, and interactive buttons.
- **Dockerized**: Pre-configured `Dockerfile` (Alpine-based for lightweight footprint) and `docker-compose.yml` for easy deployment.
- **CI/CD Pipeline**: GitHub Actions workflow that builds Docker images and performs health checks on every push.
---
## 📂 Project Structure
```bash
simple-node-app/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI workflow
├── .dockerignore           # Excluded files for Docker builds
├── app.js                  # Main server entrypoint
├── docker-compose.yml      # Docker Compose configuration
├── dockerfile              # Docker production image config
├── package.json            # Node project configuration
└── README.md               # Project documentation (this file)
 
```
---
## 🚀 Getting Started
### 📋 Prerequisites
- **Node.js**: `v18.0.0` or higher (v20+ recommended).
- **Docker & Docker Compose**: (required only for containerized deployment).
### 1. Local Setup
First, clone the repository and navigate to the project directory:
```bash
npm install
```
#### Start the application:
Run the application server locally:
```bash
node app.js
```
The server will boot up and be accessible at: **[http://localhost:3000](http://localhost:3000)**.

---
### 2. Running with Docker
You can package and run the application inside a lightweight Alpine Docker container.
#### Build the image:
```bash
docker build -t simple-node-app .
```
#### Spin up the container:
```bash
docker run -d -p 3000:3000 --name simple-node-container simple-node-app
```
---
### 3. Running with Docker Compose
For automated service orchestration, run via Docker Compose:
```bash
docker-compose up -d
```
To stop the container:
```bash
docker-compose down
```
---
## � Notes
- The server listens on port `3000` by default.
- All routes serve the same HTML landing page (no routing logic implemented yet).
- No external npm dependencies - uses Node.js built-in `http` module only.

## 🔮 Future Enhancements

### Core Application Features
- Add proper routing and 404 error handling
- Implement unit tests with Node.js test runner
- Add environment variable support for dynamic port configuration
- Expand CI/CD pipeline with automated testing

---

## 🚀 DevOps & Cloud Deployment Roadmap

### Phase 1: Kubernetes Deployment
#### 1.1 Kubernetes Manifests
#### 1.2 Helm Chart 
#### 1.3 Deploy to Kubernetes

### Phase 2: Cloud Deployment
#### 2.1 AWS ECS/EKS Deployment

### Phase 3: Monitoring & Observability
#### 3.1 Prometheus Metrics
#### 3.2 ELK Stack / Grafana Loki
#### 3.3 Application Performance Monitoring (APM)
#### 3.4 Grafana Dashboards
---

### Phase 4: Advanced CI/CD Pipeline
#### 4.1 Enhanced GitHub Actions Workflow
#### 4.2 GitOps with ArgoCD

### Phase 5: Infrastructure as Code (IaC)

#### 5.1 Terraform for AWS
#### 5.2 Terraform for GCP
