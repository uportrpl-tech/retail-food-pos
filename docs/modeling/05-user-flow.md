# 05-user-flow.md

# User Flow Document

Project : Retail Food POS

Version : 1.0

---

# 1. Purpose

Dokumen ini menjelaskan perjalanan pengguna (User Flow) ketika menggunakan Retail Food POS.

User Flow menjadi acuan untuk:

* Wireframe
* UI Design
* React Router
* Activity Diagram
* Test Scenario
* User Acceptance Test (UAT)

---

# 2. User Roles

Empat aktor utama:

* Owner
* Supervisor
* Cashier
* Administrator

Setiap aktor memiliki flow yang berbeda.

---

# 3. Global User Flow

```text
Open Browser
      │
      ▼
Login
      │
      ▼
Authentication
      │
      ▼
Role Detection
      │
      ▼
Dashboard sesuai Role
      │
      ▼
Pilih Menu
      │
      ▼
Melakukan Aktivitas
      │
      ▼
Logout
```

---

# 4. Cashier Flow

Tujuan:

Melakukan transaksi.

```text
Start

↓

Login

↓

Dashboard

↓

Open Shift

↓

POS

↓

Cari Produk

↓

Tambah ke Cart

↓

Validasi Cart

↓

Payment

↓

Cetak Struk

↓

Next Customer

↓

Close Shift

↓

Logout

↓

End
```

---

# 5. Owner Flow

Tujuan:

Monitoring bisnis.

```text
Start

↓

Login

↓

Dashboard

↓

Analytics

↓

Sales Report

↓

Profit Report

↓

Inventory Report

↓

Logout

↓

End
```

---

# 6. Supervisor Flow

```text
Start

↓

Login

↓

Dashboard

↓

Transaction Monitoring

↓

Approval

↓

Stock Monitoring

↓

Daily Report

↓

Logout

↓

End
```

---

# 7. Administrator Flow

```text
Start

↓

Login

↓

Dashboard

↓

Users

↓

Roles

↓

Permission

↓

System Configuration

↓

Logout

↓

End
```

---

# 8. Login Flow

```text
Start

↓

Open Login

↓

Input Email

↓

Input Password

↓

Klik Login

↓

Validasi

↓

Valid?

│

├── Tidak

│

▼

Tampilkan Error

│

▼

Input Ulang

│

└───────────────┐

                │

                ▼

Ya

↓

Dashboard

↓

End
```

---

# 9. POS Transaction Flow

```text
Start

↓

Open POS

↓

Search Product

↓

Product Found?

│

├── Tidak

│

▼

Notifikasi

│

└──────────────┐

               │

               ▼

Ya

↓

Tambah Cart

↓

Tambah Qty?

↓

Ya

↓

Update Qty

↓

Checkout

↓

Payment

↓

Success?

│

├── Tidak

│

▼

Retry

│

└─────────────┐

              │

              ▼

Ya

↓

Save Transaction

↓

Update Stock

↓

Print Receipt

↓

End
```

---

# 10. Product Management Flow

```text
Start

↓

Product List

↓

Klik New

↓

Input Data

↓

Save

↓

Valid?

│

├── Tidak

│

▼

Error

│

└─────────────┐

              │

              ▼

Ya

↓

Success

↓

Product List

↓

End
```

---

# 11. Purchase Flow

```text
Start

↓

Purchase List

↓

New Purchase

↓

Supplier

↓

Input Product

↓

Save

↓

Update Stock

↓

Finish
```

---

# 12. Stock Adjustment Flow

```text
Current Stock

↓

Physical Stock

↓

Different?

│

├── No

↓

Finish

│

└──────────────

Yes

↓

Input Reason

↓

Save Adjustment

↓

Stock Updated
```

---

# 13. Report Flow

```text
Dashboard

↓

Choose Report

↓

Choose Date

↓

Generate

↓

Preview

↓

Export PDF

↓

Export Excel

↓

Finish
```

---

# 14. Logout Flow

```text
Logout

↓

Confirmation

↓

Yes?

│

├── No

↓

Dashboard

│

└──────────────

Yes

↓

Destroy Session

↓

Login
```

---

# 15. Error Flow

Jika terjadi:

* Server Error
* Database Error
* Internet Disconnect

Flow:

```text
User Action

↓

Error

↓

Notification

↓

Retry

↓

Still Error?

↓

Contact Admin
```

---

# 16. UX Rules

Setiap User Flow harus:

* memiliki tujuan tunggal
* maksimal 7–9 langkah utama
* selalu memiliki jalan keluar
* selalu memiliki validasi
* selalu memiliki penanganan kesalahan

---

# 17. Relationship

User Flow akan digunakan sebagai dasar untuk:

* Wireframe
* UI Design
* React Router
* Activity Diagram
* Test Case
* QA Scenario

---

# 18. Final Principle

> Pengguna tidak berpikir dalam istilah "fitur", mereka berpikir dalam istilah "tujuan". Oleh karena itu, setiap User Flow harus dirancang untuk membantu pengguna mencapai satu tujuan dengan langkah sesedikit mungkin.
