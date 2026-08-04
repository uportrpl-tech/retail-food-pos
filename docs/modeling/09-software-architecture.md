# 09-software-architecture.md

# Software Architecture

Project : Retail Food POS

Version : 1.0

Architecture Style : Modular Monolith

Repository : Monorepo

---

# 1. Purpose

Dokumen ini menjelaskan bagaimana seluruh komponen perangkat lunak bekerja sama membentuk Retail Food POS.

Dokumen ini menjadi acuan bagi:

* Backend Developer
* Frontend Developer
* DevOps
* QA
* UI/UX
* AI Coding Partner

---

# 2. Architectural Principles

Seluruh keputusan arsitektur mengikuti prinsip:

* Domain Driven Design
* Clean Architecture
* SOLID
* KISS
* DRY
* Separation of Concerns
* High Cohesion
* Low Coupling

---

# 3. Technology Stack

Frontend

React

Vite

TypeScript

Backend

Go

Database

PostgreSQL

Container

Docker Compose

Communication

REST API

Authentication

JWT

---

# 4. Architecture Overview

```text
Browser
    │
    ▼
React Application
    │
HTTP / JSON
    │
    ▼
REST API (Go)
    │
Application Layer
    │
Domain Layer
    │
Repository
    │
PostgreSQL
```

Seluruh komunikasi antar frontend dan backend menggunakan REST API berbasis JSON melalui HTTPS.

---

# 5. C4 Container Diagram

```text
                        USER
                          │
                          ▼
                +-------------------+
                |   Web Browser     |
                +---------+---------+
                          │
                          │ HTTPS
                          ▼
                +-------------------+
                | React Web App     |
                | Vite + TS         |
                +---------+---------+
                          │
                     REST API
                          │
                          ▼
                +-------------------+
                | Go Backend API    |
                | Modular Monolith  |
                +---------+---------+
                          │
                     SQL / Repository
                          │
                          ▼
                +-------------------+
                | PostgreSQL        |
                +-------------------+
```

---

# 6. Container Responsibilities

## Browser

Menampilkan UI.

---

## React

Presentation Layer.

Bertanggung jawab terhadap:

* UI
* Routing
* Form
* State
* API Client

Tidak boleh berisi logika bisnis.

---

## Go Backend

Business Layer.

Bertanggung jawab terhadap:

* Validation
* Business Rule
* Authentication
* Authorization
* REST API
* Transaction
* Repository

---

## PostgreSQL

Persistence Layer.

Bertanggung jawab terhadap:

* Data
* Index
* Constraint
* Transaction
* Backup

---

# 7. Backend Component Diagram

```text
REST API

│

├── Authentication

├── Dashboard

├── Master Data

├── Sales

├── Inventory

├── Reporting

├── Administration

└── Settings
```

Setiap komponen merupakan modul independen dalam Modular Monolith.

---

# 8. Internal Component

Setiap domain memiliki struktur:

```text
Sales

│

├── Handler

├── DTO

├── Service

├── Repository

├── Entity

├── Mapper

└── Validator
```

Komponen tidak boleh mengakses database secara langsung selain melalui Repository.

---

# 9. Frontend Component

```text
src

│

├── app

├── features

├── shared

├── layouts

├── routes

└── assets
```

Feature mengikuti domain bisnis.

Contoh:

```text
features/

auth/

sales/

inventory/

master/

report/

settings/
```

---

# 10. Clean Architecture

```text
Presentation

↓

Application

↓

Domain

↓

Infrastructure
```

Aturan utama:

Dependency selalu mengarah ke dalam (Dependency Rule).

---

# 11. Request Flow

```text
Browser

↓

React

↓

REST API

↓

Handler

↓

Service

↓

Repository

↓

PostgreSQL

↓

Repository

↓

Service

↓

JSON

↓

React
```

---

# 12. Authentication Flow

```text
Login

↓

JWT

↓

Middleware

↓

Authorization

↓

Handler
```

Semua endpoint privat wajib melalui middleware autentikasi.

---

# 13. Error Flow

```text
UI

↓

REST API

↓

Error Handler

↓

JSON Error

↓

UI Notification
```

Gunakan format respons error yang konsisten.

---

# 14. Logging

Gunakan structured logging.

Kategori:

* Authentication
* Business
* Error
* Audit
* Performance

---

# 15. Configuration

Semua konfigurasi berasal dari:

```text
.env
```

Tidak boleh ada kredensial yang ditulis langsung pada kode.

---

# 16. Docker Architecture

```text
Docker Compose

│

├── frontend

├── backend

├── postgres

└── adminer
```

Setiap layanan berjalan pada container terpisah dan berada dalam satu jaringan Docker.

---

# 17. Dependency Rules

Frontend tidak mengakses database.

Repository tidak mengetahui HTTP.

Entity tidak mengetahui database.

Service tidak mengetahui React.

Domain tidak mengetahui framework.

---

# 18. Future Evolution

Arsitektur ini dirancang agar dapat berkembang menjadi:

* Flutter Mobile
* Multi Outlet
* Multi Tenant
* AI Service
* QRIS
* Kitchen Display
* CRM
* Loyalty
* Event Driven Architecture
* Microservice (jika diperlukan)

Tanpa perubahan besar pada domain bisnis.

---

# 19. Architectural Decision Records (ADR)

Keputusan utama:

| Keputusan          | Alasan                                            |
| ------------------ | ------------------------------------------------- |
| Monorepo           | Memudahkan pembelajaran dan kolaborasi.           |
| Modular Monolith   | Kompleksitas rendah, mudah dikembangkan.          |
| React + Vite       | Cepat, modern, ekosistem luas.                    |
| Go                 | Performa tinggi, sederhana, cocok untuk REST API. |
| PostgreSQL         | Stabil, ACID, kaya fitur, siap skala.             |
| Docker Compose     | Lingkungan pengembangan konsisten.                |
| REST API           | Mudah dipahami, mendukung web dan mobile.         |
| Clean Architecture | Memisahkan logika bisnis dari framework.          |

---

# 20. Relationship with Other Documents

Software Architecture menjadi dasar untuk:

* Folder Structure
* Docker
* API Design
* Repository Pattern
* Coding Standard
* CI/CD
* Deployment
* Flutter Integration

---

# 21. Final Principle

> **Framework dapat berubah, tetapi domain bisnis dan arsitektur harus tetap menjadi fondasi yang stabil.**
