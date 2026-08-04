# 10-deployment-diagram.md

# Deployment Architecture

Project : Retail Food POS

Version : 1.0

Deployment Strategy : Docker Compose

Architecture : Modular Monolith

---

# 1. Purpose

Dokumen ini menjelaskan bagaimana seluruh komponen aplikasi dideploy, saling terhubung, dan berkomunikasi pada lingkungan Development, Testing, dan Production.

Deployment Diagram menjadi acuan untuk:

* Docker Compose
* DevOps
* Environment Setup
* CI/CD
* Monitoring
* Troubleshooting

---

# 2. Deployment Principles

Seluruh deployment mengikuti prinsip:

* Containerized Development
* Infrastructure as Code
* Environment Consistency
* Stateless Application
* Persistent Database
* Easy Onboarding
* Single Command Deployment

---

# 3. Deployment Overview

```text
                    USER

                     │

                HTTPS (80/443)

                     │

                     ▼

            Web Browser (Chrome)

                     │

                     ▼

        +-----------------------------+

        |     React Web Application   |

        |      (Vite Build Output)    |

        +-------------+---------------+

                      │

                REST API (HTTP)

                      │

                      ▼

        +-----------------------------+

        |       Go Backend API        |

        |     Modular Monolith        |

        +-------------+---------------+

                      │

                SQL Connection

                      │

                      ▼

        +-----------------------------+

        |        PostgreSQL           |

        +-------------+---------------+

                      │

                Persistent Volume

                      │

                      ▼

               Docker Volume
```

---

# 4. Docker Deployment Diagram

```text
                    Docker Host

┌──────────────────────────────────────────────────────────┐

│                                                          │

│  retail-food-network (bridge)                            │

│                                                          │

│   ┌──────────────┐                                       │

│   │ frontend     │                                       │

│   │ React + Nginx│                                       │

│   └──────┬───────┘                                       │

│          │                                               │

│          ▼                                               │

│   ┌──────────────┐                                       │

│   │ backend      │                                       │

│   │ Go API       │                                       │

│   └──────┬───────┘                                       │

│          │                                               │

│          ▼                                               │

│   ┌──────────────┐                                       │

│   │ postgres     │                                       │

│   │ PostgreSQL   │                                       │

│   └──────┬───────┘                                       │

│          │                                               │

│          ▼                                               │

│   Docker Volume                                          │

│                                                          │

│   ┌──────────────┐                                       │

│   │ adminer      │                                       │

│   │ DB GUI       │                                       │

│   └──────────────┘                                       │

└──────────────────────────────────────────────────────────┘
```

---

# 5. Containers

## frontend

Image

React + Vite + Nginx

Responsibility

* UI
* Static Assets
* Browser Entry Point

---

## backend

Image

Go

Responsibility

* REST API
* Authentication
* Business Logic
* Validation

---

## postgres

Image

PostgreSQL

Responsibility

* Data Storage
* Transaction
* Index
* Backup

---

## adminer

Image

Adminer

Responsibility

* Database Administration
* Query
* Inspection

Development only.

---

# 6. Docker Network

Semua container berada pada satu bridge network.

```text
frontend

↓

backend

↓

postgres
```

Container tidak menggunakan localhost untuk saling berkomunikasi.

Menggunakan nama service Docker.

Contoh:

```env
DB_HOST=postgres
```

---

# 7. Persistent Storage

Data PostgreSQL disimpan pada Docker Volume.

```text
postgres_data
```

Volume tidak dihapus ketika container dihentikan.

---

# 8. Port Mapping

| Service  | Internal |               Host |
| -------- | -------: | -----------------: |
| frontend |       80 | 3000 (development) |
| backend  |     8080 |               8080 |
| postgres |     5432 |               5432 |
| adminer  |     8080 |               8081 |

Catatan: Pada production, frontend umumnya disajikan melalui reverse proxy sehingga tidak selalu menggunakan port 3000.

---

# 9. Environment Variables

Semua konfigurasi berasal dari file:

```text
.env
```

Minimal:

```text
APP_ENV

APP_PORT

DATABASE_URL

POSTGRES_USER

POSTGRES_PASSWORD

POSTGRES_DB

JWT_SECRET

JWT_EXPIRED

CORS_ALLOWED_ORIGINS
```

Tidak ada konfigurasi sensitif yang ditulis langsung di dalam kode.

---

# 10. Startup Sequence

```text
Docker Compose Up

↓

Create Network

↓

Start PostgreSQL

↓

Wait Database Ready

↓

Run Migration

↓

Start Backend

↓

Start Frontend

↓

Application Ready
```

Backend tidak boleh menerima request sebelum database siap digunakan.

---

# 11. Health Check

## frontend

GET /

HTTP 200

---

## backend

```http
GET /health
```

Response

```json
{
  "status":"UP"
}
```

---

## postgres

```sql
SELECT 1;
```

---

# 12. Development Environment

```text
Developer

↓

Git Clone

↓

Docker Compose Up

↓

Browser

↓

http://localhost:3000
```

Tidak diperlukan instalasi PostgreSQL secara lokal.

---

# 13. Production Deployment

```text
Internet

↓

Reverse Proxy (Nginx / Traefik)

↓

Frontend Container

↓

Backend Container

↓

PostgreSQL

↓

Backup Storage
```

HTTPS diakhiri pada Reverse Proxy.

---

# 14. Backup Strategy

Backup dilakukan terhadap:

* Database
* Uploaded Files (future)
* Configuration

Backup dijadwalkan secara berkala dan disimpan di lokasi terpisah.

---

# 15. Monitoring (Roadmap)

Komponen yang dapat ditambahkan:

* Prometheus
* Grafana
* Loki
* OpenTelemetry

Tanpa mengubah arsitektur utama.

---

# 16. Future Deployment

Struktur deployment mendukung evolusi menjadi:

* Flutter Mobile
* Multi Outlet
* Multi Tenant
* AI Service
* QRIS
* Kitchen Display
* Microservice

Dengan perubahan minimal pada deployment inti.

---

# 17. Relationship to Other Documents

Deployment Diagram menjadi dasar untuk:

* docker-compose.yml
* Dockerfile Frontend
* Dockerfile Backend
* CI/CD Pipeline
* Environment Configuration
* DevOps Guide

---

# 18. Final Principle

> Seluruh lingkungan pengembangan, pengujian, dan produksi harus semirip mungkin. Perbedaan hanya boleh terletak pada konfigurasi (environment), bukan pada arsitektur maupun cara aplikasi dijalankan.
