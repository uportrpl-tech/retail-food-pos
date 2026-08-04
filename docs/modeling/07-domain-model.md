# 07-domain-model.md

# Domain Model

Project : Retail Food POS

Version : 1.0

---

# 1. Purpose

Dokumen ini mendefinisikan model bisnis inti (Domain Model) dari Retail Food POS.

Domain Model menjadi dasar untuk:

* Clean Architecture
* Repository Pattern
* REST API
* Database Design
* Event Design
* React Feature
* Package Structure
* AI Coding Context

---

# 2. Domain Driven Design Overview

Retail Food POS dibangun menggunakan pendekatan **Domain-Driven Design (DDD)**.

Fokus utama adalah memodelkan **bisnis**, bukan tabel database.

Prinsip:

* Ubiquitous Language
* High Cohesion
* Low Coupling
* Single Responsibility
* Modular Domain

---

# 3. Bounded Context

```text
Retail Food POS
│
├── Authentication
├── Sales
├── Master Data
├── Inventory
├── Reporting
├── Administration
└── Settings
```

Setiap context memiliki model bisnis sendiri dan tidak saling bergantung secara langsung.

---

# 4. Domain Relationship

```text
                             Retail Food POS

                                      │

      ┌───────────────┬───────────────┬───────────────┐

      │               │               │               │

 Authentication    Master Data      Sales        Administration

                        │              │

                        │              ▼

                        │         Inventory

                        │              │

                        └──────────────┘

                               │

                               ▼

                          Reporting

                               │

                               ▼

                            Settings
```

Reporting hanya membaca data dari domain lain (read model), bukan menjadi pemilik data.

---

# 5. Authentication Domain

## Responsibility

* Login
* Logout
* Session
* JWT
* Authorization

---

## Aggregate Root

User

---

## Entities

* User
* Role
* Permission

---

## Value Objects

* Email
* PasswordHash
* AccessToken

---

## Repository

UserRepository

RoleRepository

PermissionRepository

---

## Business Rules

* Email harus unik.
* Password disimpan dalam bentuk hash.
* Setiap User memiliki minimal satu Role.

---

# 6. Master Data Domain

## Responsibility

Mengelola seluruh data referensi.

---

## Aggregate Root

Product

---

## Entities

* Product
* Category
* Supplier
* Customer
* Brand
* Unit
* Tax
* Discount

---

## Value Objects

* Money
* SKU
* Barcode
* ProductName

---

## Repository

ProductRepository

CategoryRepository

SupplierRepository

CustomerRepository

---

## Business Rules

* SKU unik.
* Barcode unik (jika digunakan).
* Harga jual tidak boleh negatif.
* Produk harus memiliki kategori.

---

# 7. Sales Domain

## Responsibility

Mengelola transaksi penjualan.

---

## Aggregate Root

Transaction

---

## Entities

* Transaction
* TransactionItem
* Payment
* Receipt

---

## Value Objects

* InvoiceNumber
* Quantity
* DiscountAmount
* PaymentMethod

---

## Repository

TransactionRepository

PaymentRepository

---

## Business Rules

* Nomor invoice unik.
* Minimal satu item dalam transaksi.
* Total dihitung dari item transaksi.
* Transaksi yang sudah selesai tidak boleh diubah tanpa proses pembatalan yang sah.

---

# 8. Inventory Domain

## Responsibility

Mengelola stok dan pergerakan barang.

---

## Aggregate Root

Inventory

---

## Entities

* Inventory
* StockMovement
* Purchase
* PurchaseItem
* StockAdjustment
* StockOpname

---

## Value Objects

* Quantity
* MovementType
* StockBalance

---

## Repository

InventoryRepository

PurchaseRepository

---

## Business Rules

* Stok tidak boleh bernilai negatif (sesuai kebijakan bisnis).
* Setiap perubahan stok menghasilkan riwayat.
* Penyesuaian stok harus menyimpan alasan.

---

# 9. Reporting Domain

## Responsibility

Menghasilkan laporan dan analitik.

---

## Aggregate Root

Report

---

## Entities

* SalesReport
* InventoryReport
* ProfitReport

---

## Business Rules

* Bersifat read-only.
* Tidak mengubah data transaksi.

---

# 10. Administration Domain

## Responsibility

Administrasi sistem.

---

## Aggregate Root

SystemUser

---

## Entities

* User
* Role
* Permission
* AuditLog
* ActivityLog

---

## Business Rules

* Semua aktivitas penting dicatat.
* Perubahan hak akses hanya dilakukan oleh Administrator.

---

# 11. Settings Domain

## Responsibility

Konfigurasi sistem.

---

## Aggregate Root

Configuration

---

## Entities

* StoreProfile
* Printer
* PaymentConfiguration
* TaxConfiguration
* BackupConfiguration

---

# 12. Shared Value Objects

Digunakan lintas domain.

* UUID
* Money
* Quantity
* Address
* PhoneNumber
* DateRange
* Timestamp

Value Object bersifat immutable.

---

# 13. Domain Events

Contoh event bisnis:

* UserLoggedIn
* ProductCreated
* ProductUpdated
* TransactionCreated
* PaymentCompleted
* ReceiptPrinted
* StockUpdated
* PurchaseReceived
* StockAdjusted

Domain Event memungkinkan sistem berkembang ke arsitektur event-driven di masa depan.

---

# 14. Repository Mapping

| Domain         | Repository              |
| -------------- | ----------------------- |
| Authentication | UserRepository          |
| Master Data    | ProductRepository       |
| Sales          | TransactionRepository   |
| Inventory      | InventoryRepository     |
| Reporting      | ReportRepository        |
| Administration | UserRepository          |
| Settings       | ConfigurationRepository |

---

# 15. Domain Dependency

```text
Authentication

↓

Sales

↓

Inventory

↓

Reporting
```

Aturan:

* Domain tidak boleh bergantung secara melingkar.
* Reporting hanya membaca data.
* Settings tidak menyimpan data transaksi.

---

# 16. Mapping ke Struktur Proyek

## Backend (Go)

```text
internal/
├── auth/
├── master/
├── sales/
├── inventory/
├── reporting/
├── administration/
└── settings/
```

## Frontend (React)

```text
src/
├── features/
│   ├── auth/
│   ├── master/
│   ├── sales/
│   ├── inventory/
│   ├── reporting/
│   ├── administration/
│   └── settings/
```

Dengan demikian bahasa domain tetap konsisten dari UI hingga backend.

---

# 17. Relationship to Other Documents

Domain Model menjadi dasar untuk:

* ERD
* Class Diagram
* Package Diagram
* Clean Architecture
* REST API Specification
* Repository Pattern
* Database Migration
* AI Context

---

# 18. Final Principle

> **Jangan memodelkan tabel. Modelkan bisnis. Database hanyalah representasi penyimpanan dari model bisnis tersebut.**
