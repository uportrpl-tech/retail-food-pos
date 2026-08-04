# 01-system-context.md

# Retail Food POS

## System Context Diagram (C4 Model - Level 1)

Version : 1.0

---

# 1. Purpose

System Context Diagram merupakan diagram tingkat paling tinggi yang menggambarkan batas sistem (System Boundary), aktor yang berinteraksi dengan sistem, serta sistem eksternal yang terhubung.

Diagram ini menjawab pertanyaan:

* Siapa saja yang menggunakan aplikasi?
* Sistem lain apa yang terhubung?
* Apa batas tanggung jawab Retail Food POS?

Diagram ini **tidak menjelaskan implementasi internal**, melainkan hubungan antar entitas di luar sistem.

---

# 2. Scope

Retail Food POS merupakan aplikasi berbasis web yang digunakan oleh usaha makanan skala kecil hingga menengah.

Fokus versi 1:

* Single Outlet
* Web Application
* REST API
* PostgreSQL
* Docker

---

# 3. Primary Actors

## Owner

Peran:

Pemilik usaha.

Hak akses:

* Dashboard
* Laporan
* Pengaturan
* Manajemen pengguna

---

## Supervisor

Peran:

Mengawasi operasional.

Hak akses:

* Monitoring transaksi
* Approval
* Rekap harian

---

## Cashier

Peran:

Melakukan transaksi.

Hak akses:

* Login
* Membuat transaksi
* Pembayaran
* Cetak struk

---

## Administrator

Peran:

Mengelola sistem.

Hak akses:

* Master data
* User
* Role
* Konfigurasi

---

# 4. External Systems

## PostgreSQL

Fungsi:

Menyimpan seluruh data aplikasi.

---

## Receipt Printer

Fungsi:

Mencetak struk transaksi.

Versi pertama:

Opsional.

---

## AI Assistant

Status:

Roadmap.

Digunakan untuk:

* Insight penjualan
* Prediksi stok
* Rekomendasi bisnis

---

## Payment Gateway

Status:

Roadmap.

Digunakan untuk:

* QRIS
* Virtual Account
* E-Wallet

---

## Email Service

Status:

Roadmap.

Digunakan untuk:

* Reset Password
* Notifikasi

---

# 5. System Boundary

Retail Food POS mencakup:

* Authentication
* Dashboard
* Master Data
* Sales
* Inventory
* Reporting
* Administration

Semua modul berada di dalam satu aplikasi backend (Modular Monolith).

---

# 6. Context Diagram

```text
                    ┌────────────────────────────┐
                    │          OWNER             │
                    └─────────────┬──────────────┘
                                  │
                                  │ Dashboard
                                  │ Report
                                  │ Analytics
                                  ▼
     ┌─────────────────────────────────────────────────────┐
     │                                                     │
     │              RETAIL FOOD POS WEB APP                │
     │                                                     │
     │  ┌──────────────────────────────────────────────┐   │
     │  │ Authentication                               │   │
     │  │ Dashboard                                    │   │
     │  │ Master Data                                  │   │
     │  │ Sales                                        │   │
     │  │ Inventory                                    │   │
     │  │ Reporting                                    │   │
     │  │ Administration                               │   │
     │  └──────────────────────────────────────────────┘   │
     │                                                     │
     └─────────────────────────────────────────────────────┘
        ▲                 ▲                  ▲
        │                 │                  │
        │                 │                  │
 ┌──────┴─────┐    ┌──────┴─────┐     ┌──────┴─────┐
 │  CASHIER   │    │SUPERVISOR  │     │ ADMIN      │
 └──────┬─────┘    └──────┬─────┘     └──────┬─────┘
        │                 │                  │
        │                 │                  │
        ▼                 ▼                  ▼

                   ┌────────────────┐
                   │ PostgreSQL DB  │
                   └────────────────┘

Roadmap Integrations

       ┌────────────────────┐
       │ Receipt Printer    │
       ├────────────────────┤
       │ Payment Gateway    │
       ├────────────────────┤
       │ AI Assistant       │
       ├────────────────────┤
       │ Email Service      │
       └────────────────────┘
```

---

# 7. Responsibilities

## Owner

Melihat performa bisnis.

Tidak melakukan transaksi harian.

---

## Supervisor

Mengontrol operasional.

---

## Cashier

Fokus pada transaksi.

Tidak dapat mengubah konfigurasi sistem.

---

## Administrator

Mengelola sistem.

Tidak bertanggung jawab terhadap operasional bisnis.

---

# 8. System Responsibility

Retail Food POS bertanggung jawab terhadap:

* autentikasi pengguna
* transaksi
* pengelolaan stok
* laporan
* master data
* keamanan data
* audit aktivitas

Tidak bertanggung jawab terhadap:

* pembayaran bank
* email eksternal
* layanan AI eksternal

Semua layanan tersebut diintegrasikan melalui API.

---

# 9. Architectural Decisions

Repository Strategy

Monorepo

Deployment Style

Modular Monolith

Frontend

React + Vite + TypeScript

Backend

Go

Database

PostgreSQL

Communication

REST API

Container

Docker Compose

---

# 10. Notes

Diagram ini menjadi dasar bagi:

* Business Process Diagram
* Information Architecture
* Use Case Diagram
* Domain Model
* Software Architecture

Perubahan aktor atau sistem eksternal harus diperbarui terlebih dahulu pada dokumen ini sebelum memengaruhi diagram lain.
