# 04-sitemap.md

# Sitemap & Navigation Structure

**Project:** Retail Food POS

**Version:** 1.0.0

---

# 1. Purpose

Dokumen ini mendefinisikan struktur halaman (Pages), navigasi, dan URL aplikasi.

Sitemap menjadi acuan untuk:

* React Router
* Sidebar Navigation
* Breadcrumb
* URL Convention
* Frontend Development
* UI/UX Design

---

# 2. Design Principles

Sitemap dirancang berdasarkan prinsip:

* Feature First
* Minimal Navigation Depth
* Maximum Three Levels
* Consistent URL
* Easy Search
* Fast Navigation

---

# 3. Global Sitemap

```text
Retail Food POS
│
├── Authentication
│
├── Dashboard
│
├── Sales
│
├── Master Data
│
├── Inventory
│
├── Reports
│
├── Administration
│
└── Settings
```

---

# 4. Route Tree

```text
/

├── login
├── forgot-password
├── reset-password

/dashboard

/sales
/sales/new
/sales/history
/sales/detail/:id
/sales/open-shift
/sales/close-shift

/master

/master/products
/master/products/new
/master/products/:id
/master/products/:id/edit

/master/categories
/master/categories/new

/master/customers
/master/customers/new

/master/suppliers
/master/suppliers/new

/master/units

/master/brands

/master/taxes

/master/discounts

/inventory

/inventory/current-stock

/inventory/stock-movement

/inventory/stock-adjustment

/inventory/purchase

/inventory/purchase/new

/inventory/purchase-return

/inventory/stock-opname

/reports

/reports/sales

/reports/products

/reports/inventory

/reports/cashier

/reports/profit

/reports/export

/admin

/admin/users

/admin/users/new

/admin/roles

/admin/permissions

/admin/activity-log

/admin/audit-log

/settings

/settings/store

/settings/printer

/settings/payment

/settings/tax

/settings/backup

/settings/preferences

/profile
```

---

# 5. Sidebar Navigation

```text
Dashboard

Sales
│
├── POS
├── History
├── Open Shift
└── Close Shift

Master Data
│
├── Products
├── Categories
├── Customers
├── Suppliers
├── Units
├── Brands
├── Taxes
└── Discounts

Inventory
│
├── Current Stock
├── Stock Movement
├── Stock Adjustment
├── Purchase
├── Purchase Return
└── Stock Opname

Reports
│
├── Sales
├── Products
├── Inventory
├── Cashier
├── Profit
└── Export

Administration
│
├── Users
├── Roles
├── Permissions
├── Activity Log
└── Audit Log

Settings
│
├── Store
├── Printer
├── Payment
├── Tax
├── Backup
└── Preferences
```

---

# 6. Breadcrumb Structure

Dashboard

↓

Master Data

↓

Products

↓

Edit Product

---

Dashboard

↓

Reports

↓

Sales Report

---

Dashboard

↓

Inventory

↓

Purchase

↓

Purchase Detail

---

# 7. Route Naming Convention

Semua route menggunakan:

* lowercase
* kebab-case
* noun-based

Contoh:

```
/master/products
```

Bukan:

```
/ProductList
```

---

# 8. CRUD Pattern

Setiap modul mengikuti pola berikut.

```text
List

↓

Create

↓

Detail

↓

Edit

↓

Delete
```

Contoh Product.

```text
/master/products

/master/products/new

/master/products/:id

/master/products/:id/edit
```

---

# 9. Navigation Priority

## High Frequency

Dashboard

POS Transaction

Products

Customers

History

---

## Medium Frequency

Inventory

Supplier

Purchase

Reports

---

## Low Frequency

Roles

Permission

Printer

Backup

Preference

---

# 10. Search Strategy

Global Search tersedia untuk:

Product

Customer

Supplier

Transaction

User

Search menggunakan shortcut:

CTRL + K

---

# 11. Dashboard Entry Point

Role menentukan halaman awal.

Owner

↓

Dashboard Analytics

Supervisor

↓

Dashboard Monitoring

Cashier

↓

Open Shift

↓

POS

Administrator

↓

Dashboard Administration

---

# 12. Permission Matrix

| Page      | Owner | Supervisor |  Cashier | Admin |
| --------- | :---: | :--------: | :------: | :---: |
| Dashboard |   ✔   |      ✔     |     ✔    |   ✔   |
| POS       |   ✔   |      ✔     |     ✔    |   ✔   |
| Products  |   ✔   |      ✔     |     ✖    |   ✔   |
| Purchase  |   ✔   |      ✔     |     ✖    |   ✔   |
| Reports   |   ✔   |      ✔     | Terbatas |   ✔   |
| Users     |   ✖   |      ✖     |     ✖    |   ✔   |
| Settings  |   ✔   |      ✖     |     ✖    |   ✔   |

---

# 13. URL Design Rules

* URL harus mudah dibaca.
* Tidak menggunakan kata kerja.
* Menggunakan bentuk jamak untuk koleksi (`products`, `customers`).
* ID hanya digunakan untuk halaman detail atau edit.
* Route harus stabil dan tidak sering berubah.

---

# 14. Mobile Navigation

Pada layar kecil:

* Sidebar berubah menjadi Drawer.
* Menu utama maksimal satu tingkat terbuka.
* Aksi transaksi utama tetap mudah dijangkau.

---

# 15. Future Expansion

Struktur sitemap telah disiapkan untuk modul berikut:

```text
/crm

/loyalty

/ai

/mobile

/multi-outlet

/kds

/accounting

/business-intelligence
```

Penambahan modul dilakukan sebagai route baru tanpa mengubah struktur utama.

---

# 16. Relationship with Other Documents

Sitemap menjadi dasar untuk:

* DESIGN.md
* Wireframe
* React Router
* Sidebar Component
* Breadcrumb Component
* Permission Middleware
* Navigation Guard

---

# 17. Final Principle

> **Satu menu mewakili satu domain bisnis, satu route mewakili satu halaman, dan satu halaman memiliki satu tujuan utama.**
