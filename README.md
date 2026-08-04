# Retail Food POS

A Point of Sale (POS) system for retail food businesses, school canteens, cafes, and small restaurants. Built with a modular monolith Go backend, React + Vite frontend, and PostgreSQL database.

## Architecture & Services

| Service | Technology | Internal Port | Host Port | Description |
|---|---|---|---|---|
| **Frontend** | React + Vite + Nginx | `80` | `3000` | Web POS User Interface |
| **Backend** | Go (Modular Monolith) | `8080` | `8080` | REST API Engine |
| **PostgreSQL** | PostgreSQL 16 Alpine | `5432` | `5432` | Primary Database |
| **Adminer** | Adminer | `8080` | `8081` | Database Administration GUI |

## Quick Start (Docker)

1. Clone the repository:
   ```bash
   git clone https://github.com/uportrpl-tech/retail-food-pos.git
   cd retail-food-pos
   ```

2. Prepare environment variables:
   ```bash
   cp .env.example .env
   ```

3. Build and launch containers:
   ```bash
   docker compose up -d --build
   ```

4. Verify services:
   - **Frontend UI**: [http://localhost:3000](http://localhost:3000)
   - **Backend Health**: [http://localhost:8080/health](http://localhost:8080/health)
   - **Adminer DB GUI**: [http://localhost:8081](http://localhost:8081)

## Project Structure

```text
retail-food-pos/
├── backend/
│   ├── cmd/
│   │   └── api/
│   │       └── main.go
│   ├── internal/
│   ├── pkg/
│   ├── migrations/
│   ├── seeds/
│   ├── configs/
│   ├── go.mod
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── public/
│   ├── nginx.conf
│   └── Dockerfile
├── docker/
├── docs/
├── .env.example
├── docker-compose.yml
└── README.md
```
