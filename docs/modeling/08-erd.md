# 08-erd.md

# Enterprise Entity Relationship Diagram

Project : Retail Food POS

Version : 1.0

Database : PostgreSQL

---

# 1. Purpose

Dokumen ini mendefinisikan struktur data logis (Logical Data Model) yang menjadi dasar implementasi database PostgreSQL.

ERD ini dirancang untuk:

* Single Outlet (v1)
* Multi Outlet Ready
* Multi Tenant Ready
* Docker Ready
* Clean Architecture
* Repository Pattern

---

# 2. Database Convention

## Primary Key

Semua tabel menggunakan

UUID

---

## Timestamp

Semua tabel memiliki:

```text
created_at
updated_at
deleted_at
```

---

## Audit

Seluruh tabel bisnis memiliki:

```text
created_by
updated_by
deleted_by
```

---

## Naming

Gunakan

snake_case

Contoh:

transaction_items

---

# 3. Domain Mapping

```text
Authentication
│
├── users
├── roles
├── permissions
└── role_permissions

Master
│
├── products
├── categories
├── units
├── brands
├── suppliers
├── customers
├── taxes
└── discounts

Sales
│
├── transactions
├── transaction_items
├── payments
└── receipts

Inventory
│
├── inventories
├── stock_movements
├── purchases
├── purchase_items
└── stock_adjustments

Administration
│
├── audit_logs
├── activity_logs
└── settings
```

---

# 4. Authentication ERD

```text
roles

1

↓

∞

users

users

∞

↓

∞

permissions

(role_permissions)
```

---

# 5. Master Data ERD

```text
categories

1

↓

∞

products

brands

1

↓

∞

products

units

1

↓

∞

products

suppliers

1

↓

∞

products
```

---

# 6. Sales ERD

```text
customers

1

↓

∞

transactions

users

1

↓

∞

transactions

transactions

1

↓

∞

transaction_items

products

1

↓

∞

transaction_items

transactions

1

↓

1

payments

transactions

1

↓

1

receipts
```

---

# 7. Inventory ERD

```text
products

1

↓

1

inventories

products

1

↓

∞

stock_movements

suppliers

1

↓

∞

purchases

purchases

1

↓

∞

purchase_items

products

1

↓

∞

purchase_items
```

---

# 8. Administration ERD

```text
users

1

↓

∞

audit_logs

users

1

↓

∞

activity_logs
```

---

# 9. Master Relationship

```text
Category
      │
      ▼
 Product
      │
      ▼
Transaction Item
      │
      ▼
 Transaction
      │
      ▼
 Payment
      │
      ▼
 Receipt
```

---

# 10. Aggregate Ownership

```text
Transaction

│

├── Transaction Item

├── Payment

└── Receipt
```

Transaction adalah Aggregate Root.

---

# 11. Cardinality

| Parent      | Child            | Relation |
| ----------- | ---------------- | -------- |
| Role        | User             | 1 : N    |
| Category    | Product          | 1 : N    |
| Brand       | Product          | 1 : N    |
| Unit        | Product          | 1 : N    |
| Supplier    | Product          | 1 : N    |
| Customer    | Transaction      | 1 : N    |
| User        | Transaction      | 1 : N    |
| Transaction | Transaction Item | 1 : N    |
| Product     | Transaction Item | 1 : N    |
| Transaction | Payment          | 1 : 1    |
| Transaction | Receipt          | 1 : 1    |
| Product     | Inventory        | 1 : 1    |
| Product     | Stock Movement   | 1 : N    |
| Purchase    | Purchase Item    | 1 : N    |

---

# 12. Core Tables

Authentication

* users
* roles
* permissions

Master

* products
* categories
* suppliers
* customers
* brands
* units

Sales

* transactions
* transaction_items
* payments
* receipts

Inventory

* inventories
* stock_movements
* purchases
* purchase_items
* stock_adjustments

Administration

* audit_logs
* activity_logs
* settings

---

# 13. Shared Columns

Semua tabel memiliki:

```text
id UUID

created_at

updated_at

deleted_at
```

Tabel bisnis juga memiliki:

```text
created_by

updated_by

deleted_by
```

---

# 14. Future Tables

Sudah disiapkan untuk:

```text
tenants

outlets

loyalty_members

membership_cards

delivery_orders

kitchen_orders

business_partners

notifications

attachments

sync_logs

devices
```

Tidak digunakan pada MVP tetapi sudah diperhitungkan.

---

# 15. Index Strategy

Index wajib pada:

* email
* sku
* barcode
* invoice_number
* transaction_date
* created_at

Composite Index:

(transaction_date, user_id)

(product_id, warehouse_id)

(category_id, status)

---

# 16. Constraint

Product

* SKU unik
* Barcode unik

Transaction

* Invoice unik

Payment

* Tidak boleh negatif

Inventory

* Tidak boleh NULL

User

* Email unik

---

# 17. Soft Delete Strategy

Menggunakan

deleted_at

Tidak melakukan hard delete pada:

* transaksi
* pembayaran
* stok
* audit

---

# 18. Audit Strategy

Semua perubahan penting dicatat.

Audit minimal:

* login
* logout
* create
* update
* delete
* payment
* stock adjustment

---

# 19. Database Layer

```text
Application

↓

Repository

↓

PostgreSQL

↓

Table

↓

Index

↓

Constraint
```

---

# 20. Relationship to Other Documents

ERD menjadi dasar:

* PostgreSQL Schema
* Migration
* Repository Pattern
* REST API
* OpenAPI
* Go Entity
* DTO
* Service
* React Model

---

# 21. Final Principle

> Setiap tabel mewakili Entity bisnis, setiap relasi mewakili aturan bisnis, dan setiap constraint melindungi integritas bisnis.
