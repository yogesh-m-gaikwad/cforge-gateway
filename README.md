# cforge-gateway

API Gateway for CircuitForge.

---

## 🧠 Overview

`cforge-gateway` is the single entry point for all client requests in the CircuitForge platform.

It is responsible for:

- Routing requests to the correct backend stack
- Validating JWT tokens
- Providing a unified API surface for frontend clients
- Enabling stack switching (NestJS, Go, Rust, etc.)

---

## 🏗️ Architecture Role

```
Frontend (circuit-ide)
        ↓
   cforge-gateway
        ↓
 Active Backend Stack (nestjs / go / rust / ...)
        ↓
  Microservices (auth, project, drawing, etc.)
```

---

## ⚙️ Features

- 🔁 **Stack Switching** via environment variable
- 🔐 **JWT Authentication Middleware**
- 📡 **Service Proxy Routing**
- 📜 **Request Logging**
- 🧩 Extensible for:
  - Rate limiting (Redis)
  - API keys
  - Observability / tracing

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

---

### 2. Setup environment

Copy example:

```bash
cp .env.example .env
```

Edit `.env`:

```env
ACTIVE_STACK=nestjs
JWT_SECRET=dev-secret
PORT=4000
```

---

### 3. Run gateway

```bash
npm run start
```

Gateway will start at:

```
http://localhost:4000
```

---

## 🔁 Stack Switching

Gateway dynamically routes requests based on:

```env
ACTIVE_STACK=nestjs
```

Supported stacks (planned):

- `nestjs` (reference implementation)
- `go`
- `springboot`
- `dotnet`
- `express`
- `rust`
- `ruby`

---

## 📡 Routing

| Route        | Service         |
| ------------ | --------------- |
| `/auth/*`    | Auth Service    |
| `/project/*` | Project Service |
| `/drawing/*` | Drawing Service |

Example:

```
POST /auth/login
→ routed to auth service of active stack
```

---

## 🔐 Authentication

- JWT expected in header:

```
Authorization: Bearer <token>
```

- Gateway verifies token using:

```
JWT_SECRET
```

- Decoded user is attached to request context

---

## 📁 Project Structure

```
src/
├── config/         # stack routing config
├── middleware/     # jwt + logging
├── proxy/          # proxy logic
├── common/         # shared constants
└── main.ts         # app entry
```

---

## 🐳 Docker (optional)

Build:

```bash
docker build -t cforge-gateway .
```

Run:

```bash
docker run -p 4000:4000 cforge-gateway
```

---

## 🔮 Future Enhancements

- Redis-based rate limiting
- API key authentication
- GraphQL federation layer
- Distributed tracing (OpenTelemetry)
- Centralized error handling

---

## 🧠 Design Principles

- Stateless gateway
- No business logic
- Contract-driven routing
- Pluggable backend stacks
- Minimal latency overhead

---

## 🤝 Related Repos

- `cforge-core` → contracts (GraphQL, DB schema)
- `cforge-nestjs` → reference backend
- `circuit-ide` → frontend

---

## 📌 Notes

- Gateway must always align with `cforge-core` contracts
- Frontend should ONLY communicate with gateway
- Backend services must NOT be exposed directly

---

## 🏁 Status

🚧 Initial version — core routing + JWT middleware complete
🔜 Next: integrate with NestJS auth service

---
