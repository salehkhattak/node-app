const http = require("http");

const PORT = process.env.PORT || 3000;
const SERVICE_NAME = process.env.SERVICE_NAME || "microservice";
const APP_ENV = process.env.APP_ENV || "development";
const BACKEND_URL = process.env.BACKEND_URL || "N/A";
const API_KEY = process.env.API_KEY ? "***CONFIGURED***" : "N/A";

const server = http.createServer((req, res) => {
    // Health check endpoint for Kubernetes liveness & readiness probes
    if (req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            status: "UP",
            service: SERVICE_NAME,
            port: PORT,
            timestamp: new Date().toISOString()
        }));
    }

    // API Info endpoint
    if (req.url === "/api/info") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            service: SERVICE_NAME,
            environment: APP_ENV,
            backendUrl: BACKEND_URL,
            apiKeyConfigured: API_KEY !== "N/A",
            message: `Hello from ${SERVICE_NAME} microservice!`
        }));
    }

    // Default HTML page
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${SERVICE_NAME.toUpperCase()} Microservice</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #0f172a, #1e293b);
            color: #f8fafc;
        }
        .card {
            background: #1e293b;
            border: 1px solid #334155;
            padding: 40px;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
            max-width: 550px;
            width: 90%;
        }
        h1 { color: #38bdf8; margin-bottom: 12px; font-size: 1.8rem; }
        .badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            background: #0284c7;
            color: white;
            font-size: 0.85rem;
            font-weight: 600;
            margin-bottom: 20px;
        }
        .info-group {
            text-align: left;
            background: #0f172a;
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-family: monospace;
            font-size: 0.9rem;
            line-height: 1.8;
        }
        .info-item span { color: #38bdf8; font-weight: bold; }
        button {
            background: #0284c7;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.2s;
        }
        button:hover { background: #0369a1; transform: translateY(-2px); }
    </style>
</head>
<body>
<div class="card">
    <h1>🚀 ${SERVICE_NAME.toUpperCase()} Microservice</h1>
    <div class="badge">Kubernetes Deployed</div>
    <div class="info-group">
        <div class="info-item"><span>Service:</span> ${SERVICE_NAME}</div>
        <div class="info-item"><span>Port:</span> ${PORT}</div>
        <div class="info-item"><span>Environment:</span> ${APP_ENV}</div>
        <div class="info-item"><span>Backend URL:</span> ${BACKEND_URL}</div>
        <div class="info-item"><span>API Key:</span> ${API_KEY}</div>
    </div>
    <button onclick="alert('Microservice status: Operational! 🎉')">Check Status</button>
</div>
</body>
</html>
`;

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
});

server.listen(PORT, () => {
    console.log(`🚀 ${SERVICE_NAME} running on port ${PORT}`);
});