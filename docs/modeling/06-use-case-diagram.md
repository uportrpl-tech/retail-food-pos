# 06-use-case-diagram.md

# Use Case Modeling

Project : Retail Food POS

Version : 1.0

---

# 1. Purpose

Dokumen ini mendefinisikan seluruh layanan (business capability) yang disediakan oleh Retail Food POS kepada setiap aktor.

Use Case menjadi dasar bagi:

* Activity Diagram
* Sequence Diagram
* API Design
* Database Design
* UI Design
* Test Case
* Sprint Backlog

---

# 2. Actors

## Owner

Hak akses:

* Dashboard
* Analytics
* Reports
* Settings

---

## Supervisor

Hak akses:

* Monitoring
* Approval
* Inventory
* Reports

---

## Cashier

Hak akses:

* POS
* Payment
* Receipt
* Customer

---

## Administrator

Hak akses:

* User
* Role
* Permission
* System Configuration

---

# 3. System Boundary

```text
+-----------------------------------------------------------+
|                 RETAIL FOOD POS SYSTEM                    |
|                                                           |
| Authentication                                             |
| Dashboard                                                  |
| Sales                                                      |
| Inventory                                                  |
| Master Data                                                |
| Reporting                                                  |
| Administration                                             |
| Settings                                                   |
+-----------------------------------------------------------+
```

Seluruh Use Case berada di dalam batas sistem tersebut.

---

# 4. High Level Use Case Diagram

```text
                               +----------------------+
                               |       OWNER         |
                               +----------+-----------+
                                          |
                 ------------------------------------------------
                 |               |               |              |
                 ▼               ▼               ▼              ▼
          View Dashboard   View Reports   View Analytics   Manage Settings


                               +----------------------+
                               |    SUPERVISOR       |
                               +----------+-----------+
                                          |
           ---------------------------------------------------------
           |                 |                  |                  |
           ▼                 ▼                  ▼                  ▼
     Monitor Sales    Approve Process    Monitor Stock     View Reports


                               +----------------------+
                               |      CASHIER        |
                               +----------+-----------+
                                          |
      -----------------------------------------------------------------------
      |              |              |              |            |             |
      ▼              ▼              ▼              ▼            ▼             ▼
    Login      Open Shift     Create Sale      Payment    Print Receipt   Close Shift


                               +----------------------+
                               |   ADMINISTRATOR     |
                               +----------+-----------+
                                          |
      ----------------------------------------------------------------------
      |              |               |              |            |           |
      ▼              ▼               ▼              ▼            ▼           ▼
 Manage Users   Manage Roles   Manage Products  Manage Stock  System Log  Configuration
```

---

# 5. Use Case Packages

## Authentication

* Login
* Logout
* Reset Password
* Change Password

---

## Dashboard

* View Dashboard
* View KPI
* View Notifications

---

## Sales

* Open Shift
* Create Transaction
* Add Item
* Remove Item
* Apply Discount
* Payment
* Print Receipt
* Close Shift
* View Transaction History

---

## Master Data

* Manage Product
* Manage Category
* Manage Supplier
* Manage Customer
* Manage Brand
* Manage Unit
* Manage Tax
* Manage Discount

---

## Inventory

* View Stock
* Purchase
* Purchase Return
* Stock Adjustment
* Stock Opname

---

## Reporting

* Sales Report
* Inventory Report
* Product Report
* Cashier Report
* Profit Report
* Export Report

---

## Administration

* User Management
* Role Management
* Permission Management
* Audit Log
* Activity Log

---

## Settings

* Store Profile
* Printer
* Payment Method
* Tax Configuration
* Backup
* Preferences

---

# 6. Include Relationship

Use Case yang selalu dipanggil oleh Use Case lain.

```
Create Transaction
        │
        ├── <<include>> Search Product
        ├── <<include>> Calculate Total
        ├── <<include>> Validate Stock
        ├── <<include>> Save Transaction
        └── <<include>> Update Inventory
```

---

# 7. Extend Relationship

Fitur tambahan yang hanya terjadi pada kondisi tertentu.

```
Payment
      │
      ├── <<extend>> Print Receipt
      ├── <<extend>> Send Email Receipt (Future)
      └── <<extend>> Send WhatsApp Receipt (Future)
```

---

# 8. Actor Permission Matrix

| Use Case           | Owner | Supervisor |  Cashier | Admin |
| ------------------ | :---: | :--------: | :------: | :---: |
| Login              |   ✔   |      ✔     |     ✔    |   ✔   |
| Dashboard          |   ✔   |      ✔     |     ✔    |   ✔   |
| Create Transaction |   ✖   |      ✔     |     ✔    |   ✖   |
| Payment            |   ✖   |      ✔     |     ✔    |   ✖   |
| Print Receipt      |   ✖   |      ✔     |     ✔    |   ✖   |
| Manage Product     |   ✔   |      ✔     |     ✖    |   ✔   |
| Purchase           |   ✔   |      ✔     |     ✖    |   ✔   |
| View Report        |   ✔   |      ✔     | Terbatas |   ✔   |
| Manage User        |   ✖   |      ✖     |     ✖    |   ✔   |
| Settings           |   ✔   |      ✖     |     ✖    |   ✔   |

---

# 9. Priority

## MVP

Authentication

Dashboard

Product

Category

Transaction

Payment

Receipt

Sales Report

---

## Version 2

Purchase

Inventory

Supplier

Customer

---

## Version 3

Analytics

AI Insight

Multi Outlet

QRIS

Kitchen Display

---

# 10. Traceability

Setiap Use Case wajib memiliki keterkaitan dengan artefak lain.

| Use Case           | User Flow | API | Entity      | UI             | Test |
| ------------------ | --------- | --- | ----------- | -------------- | ---- |
| Login              | ✔         | ✔   | User        | Login Page     | ✔    |
| Create Transaction | ✔         | ✔   | Transaction | POS Page       | ✔    |
| Payment            | ✔         | ✔   | Payment     | Payment Dialog | ✔    |
| Product            | ✔         | ✔   | Product     | Product Page   | ✔    |
| Report             | ✔         | ✔   | Report      | Report Page    | ✔    |

---

# 11. Naming Convention

Semua Use Case menggunakan pola:

**Verb + Object**

Contoh:

* Create Transaction
* View Report
* Manage Product
* Update Stock
* Print Receipt

Hindari nama seperti:

* Transaction
* Report
* Product

karena tidak menggambarkan aksi.

---

# 12. Final Principle

> Satu Use Case mewakili satu tujuan bisnis yang dapat diselesaikan oleh seorang aktor dan menjadi kontrak implementasi bagi seluruh tim pengembang.
