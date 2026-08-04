# DESIGN.md

## Retail Food POS — Design System & UI/UX Guideline

**Version:** 1.0.0

---

# 1. Document Purpose

Dokumen ini menjadi **Single Source of Truth** untuk seluruh desain UI/UX aplikasi **Retail Food POS**.

Seluruh desain, wireframe, mockup, prototype, hingga implementasi Frontend **WAJIB** mengikuti aturan pada dokumen ini.

Tujuan utama:

* Konsisten
* Mudah digunakan
* Cepat dipelajari
* Modern
* Scalable
* Mudah dikembangkan menjadi SuperApp

---

# 2. Product Vision

Membangun sistem Point of Sale modern yang mampu digunakan oleh:

* Retail Food
* Coffee Shop
* Cafe
* Bakery
* Restaurant
* Kantin
* Food Court
* UMKM

Dengan pengalaman pengguna yang:

* Sangat cepat
* Sangat sederhana
* Profesional
* Offline Friendly
* Multi Tenant Ready

---

# 3. Design Philosophy

## Motto

> **Simple. Fast. Invisible.**

UI yang baik adalah UI yang hampir tidak terasa karena pengguna dapat menyelesaikan pekerjaannya tanpa berpikir keras.

---

## Core Principle

1. User First
2. Minimal Click
3. Keyboard Friendly
4. Touch Friendly
5. Consistency
6. Accessibility
7. Performance First
8. Responsive
9. Error Prevention
10. Scalability

---

# 4. Target Users

## Cashier

Prioritas:

* transaksi cepat
* tombol besar
* shortcut keyboard
* mudah dipahami

---

## Supervisor

Prioritas:

* monitoring transaksi
* approval
* laporan

---

## Owner

Prioritas:

* dashboard
* profit
* omzet
* laporan

---

## Administrator

Prioritas:

* konfigurasi
* master data
* user management

---

# 5. UX Goals

Setiap halaman harus memenuhi target berikut:

* maksimal 3 klik menuju fitur utama
* maksimal 2 detik menemukan menu
* maksimal 5 menit belajar dasar aplikasi
* minim kesalahan input
* mudah digunakan pengguna baru

---

# 6. Visual Style

## Style

Modern SaaS Dashboard

---

## Look & Feel

* clean
* professional
* elegant
* calm
* modern
* premium

---

## Inspiration

* Stripe
* Linear
* Notion
* Shopify
* Square POS
* Toast POS
* Vercel Dashboard

---

# 7. Color System

## Primary

Blue

Digunakan untuk:

* Primary Button
* Link
* Active State

---

## Secondary

Slate

---

## Success

Green

---

## Warning

Orange

---

## Danger

Red

---

## Information

Sky Blue

---

## Background

Light Gray

---

## Surface

White

---

## Border

Soft Gray

---

## Text Primary

Dark Gray

---

## Text Secondary

Medium Gray

---

## Dark Theme

Gunakan warna dengan kontras tinggi namun tetap nyaman digunakan selama operasional panjang.

---

# 8. Typography

Font Family

Inter

Fallback

System UI

Hierarchy

H1

Dashboard Title

H2

Section

H3

Card Title

Body

Regular Text

Caption

Description

Label

Form Label

Button

Medium Weight

Table

14–15 px

Dashboard Number

Bold

---

# 9. Spacing System

Menggunakan sistem 8px.

```
4
8
16
24
32
40
48
64
80
96
```

Seluruh margin dan padding harus menggunakan kelipatan tersebut.

---

# 10. Border Radius

Small

8

Medium

12

Large

16

Card

20

Modal

24

---

# 11. Shadow

Gunakan shadow tipis.

Prioritaskan elevasi dibanding efek dramatis.

---

# 12. Icon System

Library

Lucide Icons

Aturan

* satu style
* outline
* ukuran konsisten

---

# 13. Grid System

Desktop

12 Column

Tablet

8 Column

Mobile

4 Column

Container

Responsive

---

# 14. Responsive Breakpoint

Mobile

<768

Tablet

768–1023

Desktop

1024+

Large Desktop

1440+

---

# 15. Sidebar

Desktop

Expanded

Tablet

Collapsed

Mobile

Drawer

---

# 16. Navigation

Sidebar:

Dashboard

Transaction

Products

Categories

Inventory

Customer

Supplier

Purchase

Reports

Settings

Administration

---

# 17. Dashboard Layout

Topbar

Sidebar

Workspace

Footer

Workspace harus menjadi area terbesar.

---

# 18. Card Design

Card digunakan untuk:

* KPI
* Ringkasan
* Statistik
* Informasi

Card tidak boleh terlalu penuh.

Gunakan whitespace.

---

# 19. Button Guideline

Jenis:

Primary

Secondary

Outline

Ghost

Danger

Success

Loading

Icon Button

Floating Action

State:

Default

Hover

Focus

Pressed

Disabled

Loading

---

# 20. Form Guideline

Gunakan:

* label di atas
* placeholder sebagai contoh
* validasi realtime
* helper text

Jangan gunakan placeholder sebagai label.

---

# 21. Input Guideline

Support:

* Text
* Number
* Currency
* Barcode
* Search
* Date
* Time
* Password

---

# 22. Table Guideline

Semua tabel mendukung:

* Search
* Filter
* Sort
* Pagination
* Export
* Sticky Header
* Responsive
* Bulk Action

---

# 23. Modal Guideline

Gunakan modal hanya untuk:

* konfirmasi
* form singkat
* preview

Form besar menggunakan halaman sendiri.

---

# 24. Empty State

Seluruh halaman kosong harus memiliki:

* ilustrasi
* judul
* deskripsi
* tombol aksi

---

# 25. Loading State

Gunakan Skeleton Loading.

Hindari spinner penuh layar kecuali proses autentikasi atau sinkronisasi awal.

---

# 26. Notification

Gunakan Toast.

Jenis:

Success

Warning

Error

Information

---

# 27. Confirmation

Operasi penting wajib meminta konfirmasi.

Contoh:

Delete Product

Reset Data

Close Shift

Logout

---

# 28. Keyboard Shortcut

Target utama:

Kasir.

Contoh:

F2

Cari Produk

F4

Customer

F8

Discount

F9

Payment

ESC

Close Dialog

Ctrl + S

Save

Ctrl + F

Search

---

# 29. Accessibility

Minimal WCAG 2.2 AA.

Wajib:

* keyboard navigation
* focus indicator
* screen reader friendly
* sufficient contrast
* semantic HTML

---

# 30. Animation

Durasi

150–250 ms

Gunakan:

* fade
* slide
* scale

Hindari animasi berlebihan.

---

# 31. Dark Mode

Dark Mode bukan sekadar membalik warna.

Harus tetap:

* nyaman
* jelas
* kontras baik
* tidak menyilaukan

---

# 32. UX Rules

Selalu tampilkan:

* loading
* success
* error
* empty

Setiap halaman harus memiliki keempat state tersebut.

---

# 33. Error Handling

Error harus:

* jelas
* singkat
* memberikan solusi

Contoh:

❌ Error

Invalid request

✔ Lebih baik

Email atau password yang Anda masukkan tidak sesuai.

---

# 34. Mobile UX

Prioritas:

* tombol besar
* satu tangan
* bottom sheet
* drawer
* touch target minimal 44×44 px

---

# 35. Performance Rules

Hindari:

* terlalu banyak animasi
* terlalu banyak warna
* nested modal
* scrolling horizontal

---

# 36. Design Tokens

Seluruh warna, spacing, radius, shadow, dan typography harus diimplementasikan menggunakan **Design Tokens** (CSS Variables atau Tailwind Theme Extension). Tidak diperbolehkan menggunakan nilai "hardcoded" secara langsung pada komponen.

---

# 37. Component States

Setiap komponen interaktif wajib memiliki state berikut:

* Default
* Hover
* Focus
* Active
* Disabled
* Loading
* Error
* Success

Dokumentasikan perilaku visual dan fungsional untuk setiap state.

---

# 38. Do & Don't

## Do

* Gunakan whitespace yang cukup.
* Gunakan ikon untuk membantu pemahaman, bukan menggantikan teks.
* Gunakan warna sebagai penanda, bukan satu-satunya pembeda.
* Konsisten pada pola interaksi.

## Don't

* Jangan menggunakan lebih dari satu gaya ikon.
* Jangan memakai lebih dari dua font.
* Jangan membuat halaman yang memerlukan scroll horizontal.
* Jangan menempatkan lebih dari satu aksi utama dalam satu area visual.

---

# 39. Design Review Checklist

Sebelum implementasi Frontend:

* [ ] Konsisten dengan Design System
* [ ] Responsive
* [ ] Accessible
* [ ] Dark Mode tersedia
* [ ] Keyboard Friendly
* [ ] Empty State tersedia
* [ ] Loading State tersedia
* [ ] Error State tersedia
* [ ] Success State tersedia
* [ ] Touch Friendly
* [ ] Menggunakan Design Tokens
* [ ] Mengikuti struktur komponen yang telah ditetapkan

---

# 40. Evolution Strategy

Design System ini dirancang untuk berkembang tanpa mengubah fondasi.

Tahapan evolusi:

1. Retail Food POS
2. Multi Outlet POS
3. Inventory Management
4. CRM & Loyalty
5. Kitchen Display System (KDS)
6. Mobile POS (Flutter)
7. Analytics Dashboard
8. SuperApp Ecosystem

Komponen baru harus dibangun sebagai ekstensi dari Design System, bukan membuat pola visual baru yang tidak konsisten.

---

# Final Principle

> **Setiap keputusan desain harus dapat dijelaskan berdasarkan kebutuhan pengguna, bukan sekadar preferensi visual. Konsistensi, kecepatan, dan kemudahan penggunaan selalu lebih penting daripada efek dekoratif.**
