# 03-information-architecture.md

# Information Architecture

**Project:** Retail Food POS

**Version:** 1.0.0

---

# 1. Purpose

Information Architecture (IA) mendefinisikan bagaimana informasi, fitur, modul, dan navigasi aplikasi diorganisasikan sehingga mudah dipahami oleh pengguna maupun developer.

Dokumen ini menjadi dasar untuk:

* Sitemap
* Menu Navigation
* UI/UX Design
* REST API
* Database Design
* Backend Module
* Frontend Feature Structure

---

# 2. Design Principles

Information Architecture dirancang berdasarkan prinsip berikut:

* Task-Oriented
* Feature-Based
* Modular
* Consistent
* Scalable
* Easy Navigation
* Low Cognitive Load
* Future Ready

---

# 3. Core Domains

Retail Food POS dibagi menjadi delapan domain utama.

```text
Retail Food POS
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

Setiap domain merupakan satu modul bisnis yang dapat dikembangkan secara mandiri.

---

# 4. Information Architecture

```text
Retail Food POS
│
├── Authentication
│   ├── Login
│   ├── Logout
│   ├── Forgot Password
│   ├── Change Password
│   └── User Profile
│
├── Dashboard
│   ├── Summary
│   ├── Today's Sales
│   ├── Revenue
│   ├── Top Products
│   ├── Low Stock
│   └── Recent Transactions
│
├── Sales
│   ├── Open Shift
│   ├── POS Transaction
│   ├── Shopping Cart
│   ├── Payment
│   ├── Receipt
│   ├── Close Shift
│   └── Transaction History
│
├── Master Data
│   ├── Product
│   ├── Category
│   ├── Unit
│   ├── Brand
│   ├── Supplier
│   ├── Customer
│   ├── Tax
│   └── Discount
│
├── Inventory
│   ├── Current Stock
│   ├── Stock Movement
│   ├── Stock Adjustment
│   ├── Purchase
│   ├── Purchase Return
│   └── Stock Opname
│
├── Reporting
│   ├── Sales Report
│   ├── Product Report
│   ├── Inventory Report
│   ├── Cashier Report
│   ├── Profit Report
│   └── Export
│
├── Administration
│   ├── User
│   ├── Role
│   ├── Permission
│   ├── Audit Log
│   └── Activity Log
│
└── Settings
    ├── Store Profile
    ├── Printer
    ├── Payment Method
    ├── Tax
    ├── Backup
    └── System Preference
```

---

# 5. Module Responsibilities

## Authentication

Bertanggung jawab terhadap:

* autentikasi
* otorisasi
* sesi pengguna
* keamanan akun

---

## Dashboard

Menampilkan ringkasan operasional secara real-time.

Tidak mengubah data bisnis.

---

## Master Data

Mengelola seluruh data referensi.

Perubahan pada modul ini akan memengaruhi transaksi.

---

## Sales

Core Business Module.

Seluruh transaksi penjualan terjadi pada modul ini.

Modul ini memiliki prioritas performa tertinggi.

---

## Inventory

Mengelola pergerakan stok.

Tidak melakukan transaksi penjualan secara langsung.

---

## Reporting

Menghasilkan laporan berdasarkan data transaksi.

Tidak boleh mengubah data transaksi.

---

## Administration

Mengelola pengguna dan keamanan sistem.

---

## Settings

Mengelola konfigurasi aplikasi.

---

# 6. Navigation Hierarchy

Level 1

Dashboard

Sales

Inventory

Master Data

Reporting

Administration

Settings

---

Level 2

Contoh Master Data

Product

Category

Supplier

Customer

Unit

Brand

Tax

Discount

---

Level 3

Contoh Product

List

Detail

Create

Edit

Delete

Import

Export

---

# 7. Access Matrix

| Module         | Owner | Supervisor |    Cashier   | Admin |
| -------------- | :---: | :--------: | :----------: | :---: |
| Dashboard      |   ✔   |      ✔     |       ✔      |   ✔   |
| Sales          |   ✔   |      ✔     |       ✔      |   ✔   |
| Inventory      |   ✔   |      ✔     |       ✖      |   ✔   |
| Master Data    |   ✔   |      ✔     |       ✖      |   ✔   |
| Reporting      |   ✔   |      ✔     | ✔ (terbatas) |   ✔   |
| Administration |   ✖   |      ✖     |       ✖      |   ✔   |
| Settings       |   ✔   |      ✖     |       ✖      |   ✔   |

---

# 8. Data Ownership

| Data        | Owner Module   |
| ----------- | -------------- |
| User        | Administration |
| Role        | Administration |
| Product     | Master Data    |
| Category    | Master Data    |
| Supplier    | Master Data    |
| Customer    | Master Data    |
| Transaction | Sales          |
| Payment     | Sales          |
| Receipt     | Sales          |
| Inventory   | Inventory      |
| Purchase    | Inventory      |

Setiap data hanya memiliki satu modul pemilik.

Modul lain mengakses melalui service atau API.

---

# 9. Design Rules

* Setiap menu mewakili satu domain bisnis.
* Setiap domain memiliki tanggung jawab yang jelas.
* Hindari menu dengan fungsi yang tumpang tindih.
* Maksimal tiga tingkat navigasi.
* Penamaan menggunakan istilah bisnis yang mudah dipahami pengguna.

---

# 10. Future Expansion

Struktur IA telah disiapkan untuk penambahan modul berikut tanpa mengubah fondasi:

```text
Retail Food POS
│
├── CRM
├── Loyalty
├── Kitchen Display
├── Delivery
├── Marketplace
├── AI Insight
├── Mobile POS
├── Multi Outlet
├── Accounting
└── Business Intelligence
```

---

# 11. Relationship to Other Documents

Information Architecture menjadi acuan untuk:

* 04-sitemap.md
* DESIGN.md
* PRD.md
* API Specification
* Software Architecture
* Database Design
* Frontend Feature Structure
* Backend Module Structure

Perubahan pada Information Architecture harus dilakukan sebelum mengubah desain UI, struktur API, atau struktur folder proyek.

---

# 12. Final Principle

> **Organisasikan berdasarkan domain bisnis, bukan berdasarkan layar atau teknologi.**

Dengan pendekatan ini, struktur aplikasi akan tetap konsisten ketika berkembang dari versi UKK menjadi sistem enterprise yang memiliki banyak modul dan pengguna.
