# PRD.md

# Product Requirements Document

**Project Name:** Retail Food POS

**Version:** 1.0.0

**Status:** Draft

**Owner:** RPL Software House

---

# 1. Executive Summary

Retail Food POS adalah aplikasi Point of Sale berbasis web yang dirancang untuk membantu UMKM makanan, kantin sekolah, kafe, dan restoran kecil dalam mengelola transaksi, stok, pelanggan, serta laporan penjualan secara efisien.

Produk ini dibangun sebagai aplikasi **offline-friendly**, **multi-tenant ready**, dan memiliki arsitektur yang dapat dikembangkan menjadi SuperApp.

---

# 2. Vision Statement

Menjadi platform Point of Sale modern yang sederhana, cepat, stabil, dan mudah digunakan oleh bisnis makanan di Indonesia.

---

# 3. Mission

* Mempercepat proses transaksi.
* Mengurangi kesalahan pencatatan.
* Mempermudah pengelolaan stok.
* Menyediakan laporan penjualan secara real-time.
* Menjadi fondasi pengembangan ekosistem aplikasi bisnis.

---

# 4. Problem Statement

Sebagian besar UMKM makanan masih melakukan pencatatan transaksi secara manual atau menggunakan aplikasi yang kompleks dan mahal.

Akibatnya:

* Transaksi lambat.
* Kesalahan perhitungan sering terjadi.
* Stok tidak terpantau.
* Laporan terlambat.
* Sulit mengambil keputusan berdasarkan data.

Retail Food POS hadir untuk menyelesaikan permasalahan tersebut melalui aplikasi yang sederhana namun profesional.

---

# 5. Business Goals

Jangka Pendek

* Aplikasi siap digunakan untuk simulasi UKK.
* Mendukung operasional satu outlet.
* Stabil untuk transaksi harian.

Jangka Menengah

* Multi outlet.
* Multi tenant.
* Mobile App.
* Dashboard Owner.

Jangka Panjang

* Menjadi Business SuperApp.

---

# 6. Success Metrics

Target keberhasilan produk:

* Waktu login < 3 detik.
* Membuat transaksi < 30 detik.
* Pencarian produk < 1 detik.
* Tidak ada kehilangan data transaksi.
* Tingkat keberhasilan transaksi > 99%.

---

# 7. Target Users

## Owner

Kebutuhan:

* Dashboard bisnis.
* Laporan.
* Profit.
* Analitik.

---

## Supervisor

Kebutuhan:

* Monitoring operasional.
* Approval.
* Rekap harian.

---

## Kasir

Kebutuhan:

* Transaksi cepat.
* Pencarian produk.
* Cetak struk.
* Shift kasir.

---

## Admin

Kebutuhan:

* Kelola master data.
* Pengguna.
* Pengaturan sistem.

---

# 8. User Persona

## Persona 1

Nama: Andi

Profesi: Kasir

Target:

Melayani pelanggan secepat mungkin.

Frustrasi:

* Menghitung manual.
* Salah input.
* Antrian panjang.

---

## Persona 2

Nama: Pak Budi

Profesi: Owner

Target:

Mengetahui omzet setiap hari.

Frustrasi:

* Laporan terlambat.
* Tidak mengetahui stok.

---

# 9. Scope

## In Scope

Authentication

Dashboard

Master Produk

Kategori

Pelanggan

Supplier

Transaksi

Pembayaran

Cetak Struk

Laporan

Pengaturan

User Management

---

## Out of Scope

Marketplace

Akuntansi

Payroll

CRM lanjutan

Loyalty Program

Kitchen Display System

Mobile App

---

# 10. Functional Requirements

## Authentication

* Login
* Logout
* Reset Password
* Role Based Access

---

## Dashboard

* Ringkasan Penjualan
* Produk Terlaris
* Omzet Hari Ini
* Grafik Penjualan

---

## Product

* Tambah
* Edit
* Hapus
* Search
* Filter
* Import
* Export

---

## Transaction

* Cart
* Diskon
* Pajak
* Pembayaran
* Cetak Struk
* Void
* Refund (opsional)

---

## Report

* Harian
* Mingguan
* Bulanan
* Produk
* Kasir
* Omzet

---

# 11. Non Functional Requirements

Performance

* Cepat
* Ringan

Security

* Authentication
* Authorization
* Audit Log

Availability

* Stabil

Usability

* Mudah digunakan

Maintainability

* Clean Architecture
* Modular

Scalability

* Multi Tenant Ready

Accessibility

* WCAG 2.2 AA

---

# 12. User Journey

Owner

Login

↓

Dashboard

↓

Laporan

↓

Analisis

↓

Logout

Kasir

Login

↓

Open Shift

↓

Transaksi

↓

Pembayaran

↓

Cetak Struk

↓

Close Shift

---

# 13. Business Rules

* Produk tidak boleh dijual jika stok habis (opsional sesuai kebijakan).
* Harga jual tidak boleh negatif.
* Diskon maksimal mengikuti hak akses pengguna.
* Nomor transaksi harus unik.
* Setiap transaksi memiliki jejak audit.
* Penghapusan data penting dilakukan melalui mekanisme yang aman (misalnya soft delete).

---

# 14. Roles & Permissions

Owner

Akses penuh.

Supervisor

Monitoring dan persetujuan.

Kasir

Transaksi.

Admin

Master Data.

---

# 15. Product Modules

Core

Authentication

Dashboard

Master

Product

Category

Customer

Supplier

Sales

Transaction

Payment

Receipt

Inventory

Stock

Adjustment

Purchase

Reporting

Administration

Settings

Users

Roles

---

# 16. Product Backlog (High Level)

Epic 1

Authentication

Epic 2

Dashboard

Epic 3

Master Data

Epic 4

Sales

Epic 5

Inventory

Epic 6

Reports

Epic 7

Administration

---

# 17. Assumptions

* Pengguna memiliki koneksi jaringan lokal atau internet.
* Browser modern digunakan.
* Database PostgreSQL tersedia melalui Docker.
* Sistem dikembangkan menggunakan React, Go, dan REST API.

---

# 18. Constraints

* Fokus pada web application.
* Maksimal dua hingga tiga developer per tim.
* Durasi pengembangan mengikuti sprint pembelajaran.
* Teknologi utama tidak berubah selama proyek berlangsung tanpa persetujuan Product Owner.

---

# 19. Risks

* Perubahan kebutuhan pengguna.
* Keterbatasan waktu pengembangan.
* Kurangnya pengujian.
* Konflik kode saat kolaborasi.
* Gangguan lingkungan pengembangan.

---

# 20. Definition of Success

Produk dinyatakan berhasil apabila:

* Seluruh fitur MVP selesai.
* Tidak terdapat bug kritis.
* Lulus pengujian fungsional.
* Dapat digunakan untuk simulasi UKK.
* Siap dikembangkan ke versi berikutnya tanpa perubahan arsitektur besar.

---

# 21. Future Roadmap

Version 1

Single Outlet POS

Version 2

Inventory Management

Version 3

Multi Outlet

Version 4

Mobile POS (Flutter)

Version 5

AI Business Insight

Version 6

Business SuperApp

---

# Final Statement

Seluruh keputusan mengenai desain UI/UX, arsitektur perangkat lunak, desain database, API, implementasi frontend, backend, serta penggunaan AI dalam proyek wajib mengacu pada dokumen PRD ini. Setiap perubahan kebutuhan harus melalui proses evaluasi dan persetujuan Product Owner agar ruang lingkup proyek tetap terjaga dan pengembangan berlangsung secara konsisten.
