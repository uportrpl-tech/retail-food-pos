# 02-business-process.md

# Business Process Model (BPMN 2.0)

Project : Retail Food POS

Version : 1.0

---

# 1. Purpose

Dokumen ini mendeskripsikan proses bisnis Retail Food POS menggunakan standar BPMN 2.0.

Tujuan:

* Memahami proses bisnis saat ini (AS-IS).
* Mendesain proses bisnis yang diusulkan (TO-BE).
* Menjadi dasar penyusunan Use Case, Activity Diagram, API, dan implementasi aplikasi.

---

# 2. Business Actors

Proses bisnis melibatkan beberapa aktor utama:

* Customer
* Cashier
* Supervisor
* Owner
* Administrator
* Retail Food POS
* PostgreSQL

---

# 3. Business Process AS-IS (Manual)

## Deskripsi

Seluruh transaksi masih dilakukan secara manual menggunakan buku tulis dan kalkulator.

### BPMN Flow

```text
(Start)
   │
   ▼
Customer Memesan Makanan
   │
   ▼
Kasir Mencatat Pesanan
   │
   ▼
Kasir Menghitung Total dengan Kalkulator
   │
   ▼
Customer Membayar
   │
   ▼
Kasir Menulis Bukti Pembayaran
   │
   ▼
Kasir Menyerahkan Pesanan
   │
   ▼
Kasir Mencatat Penjualan di Buku
   │
   ▼
Owner Merekap Penjualan Manual
   │
   ▼
Owner Menghitung Omzet
   │
   ▼
(End)
```

---

# 4. Permasalahan AS-IS

* Perhitungan manual rawan kesalahan.
* Tidak ada histori transaksi digital.
* Stok tidak terbarui otomatis.
* Laporan dibuat di akhir hari.
* Sulit mencari transaksi lama.
* Tidak ada audit aktivitas pengguna.

---

# 5. Business Process TO-BE

## Deskripsi

Seluruh transaksi dilakukan melalui Retail Food POS sehingga pencatatan, stok, dan laporan diperbarui secara otomatis.

### BPMN Flow

```text
(Start)
   │
   ▼
Kasir Login
   │
   ▼
Open Shift
   │
   ▼
Customer Memesan Produk
   │
   ▼
Cari Produk
   │
   ▼
Tambah ke Cart
   │
   ▼
Validasi Stok
   │
   │
   ├── Tidak tersedia
   │       │
   │       ▼
   │   Tampilkan Notifikasi
   │       │
   │       ▼
   │   Pilih Produk Lain
   │
   └── Tersedia
           │
           ▼
      Hitung Total
           │
           ▼
     Pilih Metode Pembayaran
           │
           ▼
      Konfirmasi Pembayaran
           │
           ▼
    Simpan Transaksi
           │
           ▼
      Update Stok
           │
           ▼
      Cetak Struk
           │
           ▼
     Dashboard Terbarui
           │
           ▼
       Close Shift
           │
           ▼
(End)
```

---

# 6. Swimlane BPMN

## Lane 1 — Customer

* Memilih makanan.
* Melakukan pembayaran.
* Menerima struk.

---

## Lane 2 — Cashier

* Login.
* Membuat transaksi.
* Menerima pembayaran.
* Menyerahkan struk.

---

## Lane 3 — Retail Food POS

* Validasi pengguna.
* Menghitung total.
* Menyimpan transaksi.
* Memperbarui stok.
* Membuat laporan.

---

## Lane 4 — PostgreSQL

* Menyimpan data transaksi.
* Menyimpan data stok.
* Menyimpan histori.

---

## Lane 5 — Owner

* Membuka dashboard.
* Melihat laporan.
* Menganalisis penjualan.

---

# 7. Main Business Processes

## Authentication

Login

↓

Validasi User

↓

Dashboard

---

## Sales

Cari Produk

↓

Tambah Cart

↓

Pembayaran

↓

Cetak Struk

---

## Inventory

Barang Masuk

↓

Update Stok

↓

Barang Keluar

↓

Riwayat Stok

---

## Reporting

Ambil Data

↓

Hitung Statistik

↓

Generate Dashboard

↓

Export PDF / Excel

---

# 8. Business Rules

## Penjualan

* Produk harus aktif.
* Harga tidak boleh negatif.
* Jumlah minimal satu.

---

## Pembayaran

* Total pembayaran harus mencukupi.
* Sistem menghitung kembalian secara otomatis.

---

## Stok

* Stok diperbarui setelah transaksi berhasil.
* Histori stok wajib tersimpan.

---

## Shift Kasir

* Kasir wajib membuka shift sebelum transaksi pertama.
* Shift harus ditutup sebelum logout.

---

# 9. Exception Flow

## Login Gagal

User memasukkan kredensial salah.

↓

Sistem menampilkan pesan kesalahan.

↓

User mencoba kembali.

---

## Produk Tidak Ditemukan

Kasir mencari produk.

↓

Produk tidak tersedia.

↓

Sistem memberikan notifikasi.

↓

Kasir dapat menambah produk baru (jika memiliki hak akses) atau membatalkan transaksi.

---

## Pembayaran Kurang

Nominal pembayaran lebih kecil dari total.

↓

Sistem menolak transaksi.

↓

Kasir meminta pembayaran tambahan.

---

## Printer Tidak Terhubung

Transaksi berhasil disimpan.

↓

Cetak struk gagal.

↓

Kasir dapat mencetak ulang setelah printer tersedia.

---

# 10. Future Business Process

Roadmap berikutnya:

* QRIS Payment.
* Multi Outlet.
* Kitchen Display System.
* Delivery Order.
* Loyalty Program.
* AI Sales Insight.
* WhatsApp Notification.

Diagram BPMN dapat diperluas tanpa mengubah proses inti transaksi.

---

# 11. Output Dokumen

Dokumen BPMN ini menjadi dasar penyusunan:

* Use Case Diagram.
* Activity Diagram.
* Sequence Diagram.
* Domain Model.
* ERD.
* API Design.
* UI Flow.
* Test Scenario.

Setiap perubahan proses bisnis harus diperbarui terlebih dahulu pada dokumen ini sebelum diimplementasikan ke dalam kode.
