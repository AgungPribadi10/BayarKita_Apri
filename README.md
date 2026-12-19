# BayarKitaBersama (BayarKita)

Aplikasi Web Pembayaran Tagihan Multi-Layanan dan Pengisian Pulsa berbasis *frontend* (*client-side*) yang dibangun untuk memenuhi proyek UAS Pemrograman Web 2.

> **Catatan Simulasi:** Aplikasi ini berjalan sepenuhnya di sisi *frontend* menggunakan data simulasi (*dummy*) dan `LocalStorage` browser. Aplikasi tidak terhubung dengan server, database, maupun sistem pembayaran (*payment gateway*) sungguhan.

---

## Deskripsi Aplikasi

**BayarKitaBersama** (disebut juga **BayarKita**) adalah aplikasi web bertipe *Single Page Application* (SPA) sederhana yang menyimulasikan layanan pembayaran tagihan rutin, biaya kuliah/SPP, serta pembelian pulsa dan paket data dalam satu antarmuka yang modern dan responsif.

Pengguna dapat memilih layanan, memasukkan nomor pelanggan atau nomor tujuan, memvalidasi input, meninjau rincian tagihan, memilih metode pembayaran simulasi (**Virtual Account**, **QRIS**, atau **Teller/Kasir**), menyelesaikan transaksi, melihat bukti pembayaran, dan mengelola riwayat transaksi yang tersimpan secara lokal di browser.

### Target Pengguna
- **Masyarakat umum** yang membutuhkan simulasi pembayaran tagihan rutin serta pengisian pulsa dan paket data.
- **Mahasiswa** yang membutuhkan simulasi pengecekan dan pembayaran cicilan biaya kuliah (SPP).

---

## Daftar Fitur

1. **Dashboard / Beranda**
   - Identitas aplikasi **BayarKitaBersama** / **BayarKita**.
   - Ringkasan saldo simulasi.
   - Akses cepat menuju layanan pembayaran utama.
   - Banner informasi atau promo simulasi.
   - Navigasi menu/section menuju setiap layanan dan riwayat transaksi.

2. **Bayar Tagihan Multi-Layanan**
   - Kategori layanan: **Listrik (PLN)**, **Air (PDAM)**, **Internet**, dan **Seminar/Event**.
   - Pengecekan nomor pelanggan / kode referensi melalui tombol **Cek Tagihan**.
   - Tampilan detail tagihan: nama pelanggan, alamat atau periode tagihan, tagihan pokok, denda (jika ada), total pembayaran, dan tanggal jatuh tempo.
   - Validasi status agar tagihan yang sudah lunas tidak dapat dibayar ulang.

3. **Biaya Kuliah / SPP**
   - Pencarian data mahasiswa berdasarkan **NIM** (12 digit angka).
   - Daftar cicilan semester (6–8 item) berisi nomor, deskripsi, jumlah pembayaran, status lunas/belum lunas, dan kotak pilih pembayaran.
   - Pemilihan satu atau beberapa tagihan yang belum lunas dengan perhitungan total pembayaran otomatis.
   - Fitur pencarian nomor tagihan untuk melihat kode tagihan, jenis tagihan, semester, dan status pembayaran.

4. **Isi Pulsa & Paket Data**
   - Pilihan operator/provider: **Telkomsel**, **XL Axiata**, **Indosat Ooredoo**, **Tri (3)**, **Smartfren**, dan **Axis**.
   - Validasi nomor HP (10–13 digit, diawali `08`) serta pencocokan prefix dengan provider yang dipilih.
   - Pilihan nominal pulsa (`Rp10.000`, `Rp25.000`, `Rp50.000`, `Rp100.000`, `Rp200.000`, serta nominal khusus tambahan) dan paket data.
   - Ringkasan nomor tujuan, provider, produk, dan harga sebelum konfirmasi pembayaran.

5. **Metode Pembayaran Simulasi**
   - **Virtual Account:** Menghasilkan nomor Virtual Account simulasi beserta instruksi pembayaran sesuai bank yang dipilih.
   - **QRIS:** Menampilkan QR code simulasi/placeholder beserta penghitung waktu (*countdown timer*) selama 5 menit.
   - **Teller / Kasir:** Menampilkan kode pembayaran beserta informasi lokasi kantor atau kasir simulasi.

6. **Riwayat Transaksi & Bukti Pembayaran**
   - Bukti transaksi otomatis tampil setelah proses *loading* simulasi selesai.
   - Penyimpanan riwayat ke `LocalStorage` dengan kunci `transactions` (tetap tersedia saat halaman dimuat ulang).
   - Data riwayat mencakup: ID transaksi, tanggal transaksi, jenis layanan, nomor pelanggan/tujuan, total pembayaran, metode pembayaran, dan status transaksi.
   - Melihat detail transaksi serta menghapus seluruh riwayat transaksi dengan dialog konfirmasi.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik halaman dan section SPA.
- **CSS3** — Tata letak responsif (CSS Grid, Flexbox, Media Queries), skema warna hijau/teal, dan animasi antarmuka.
- **Vanilla JavaScript (ES6+)** — Navigasi section, manajemen *event*, validasi form, perhitungan dinamis, manipulasi DOM, dan pengelolaan data simulasi.
- **Web Storage API (`LocalStorage`)** — Penyimpanan persisten riwayat transaksi pada browser pengguna.

---

## Struktur Folder Proyek (Rancangan)

Sesuai dokumen [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md), struktur folder proyek yang direncanakan adalah sebagai berikut:

```text
bayarkita/
├── index.html
├── README.md
├── perancangan.md
├── UI-UX.md
├── PENGUJIAN.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── data.js      # Data dummy tagihan, SPP, provider, prefix, produk, & metode bayar
    │   ├── utils.js     # Fungsi bantuan (validasi input, format Rupiah, helper tanggal/ID)
    │   └── app.js       # Logika navigasi SPA, alur transaksi, render DOM, & LocalStorage
    └── images/
        └── logo.png     # Logo dan aset visual aplikasi
```

---

## Cara Menjalankan Aplikasi

Karena aplikasi ini berjalan di sisi *frontend* tanpa *build tools* atau *backend*, aplikasi dapat dijalankan dengan salah satu cara berikut:

### 1. Melalui Server Lokal (Laragon / XAMPP / Live Server) — Disarankan
1. Pastikan seluruh file aplikasi berada di dalam direktori web server lokal (misalnya `c:\laragon\www\UAS_PEMROGRAMANWEB2`).
2. Jalankan layanan web server (Apache/Nginx pada Laragon) atau ekstensi **Live Server** di VS Code.
3. Buka browser dan akses `http://localhost/UAS_PEMROGRAMANWEB2/` (atau sesuaikan dengan alamat *virtual host* / port Live Server).

### 2. Membuka Langsung di Browser
1. Buka folder proyek pada File Explorer.
2. Klik dua kali file `index.html` atau buka melalui browser modern (Chrome, Edge, Firefox).

---

## Ketentuan Validasi & Data Simulasi

Ringkasan aturan validasi yang diterapkan pada form input:
- **PLN, PDAM, dan Internet:** Angka dengan panjang minimal 8–12 karakter.
- **Seminar / Event:** Kode referensi alfanumerik (huruf dan angka).
- **NIM (Biaya Kuliah / SPP):** 12 digit angka.
- **Nomor HP:** 10–13 digit angka dan diawali `08`.
- **Metode Pembayaran:** Wajib dipilih sebelum menekan tombol pembayaran.
- **Status Tagihan:** Tagihan berstatus *lunas* ditolak jika dicoba dibayar ulang.

Data simulasi disiapkan pada `assets/js/data.js` dengan cakupan minimum:
- ≥ 5 nomor pelanggan PLN dengan nominal berbeda.
- ≥ 3 nomor pelanggan PDAM.
- ≥ 3 nomor pelanggan Internet.
- ≥ 3 data NIM (masing-masing memiliki 6–8 item cicilan semester).
- Daftar provider, prefix nomor HP, nominal pulsa, paket data, dan metode pembayaran.

---

## Kelengkapan Dokumentasi & Pengumpulan

Sesuai bagian dokumentasi pada [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md):
- [x] Dokumen perancangan ([perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md))
- [x] Dokumentasi proyek ([README.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/README.md))
- [x] Dokumen desain antarmuka ([UI-UX.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/UI-UX.md))
- [x] Dokumen rencana & skenario pengujian ([PENGUJIAN.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/PENGUJIAN.md))
- [x] Implementasi *source code* (`index.html`, `assets/`)
- [ ] Screenshot tampilan Desktop dan Mobile
- [ ] Link demo (GitHub Pages / Netlify) — *opsional / jika diunggah*
- [ ] Video tutorial penggunaan aplikasi (durasi maksimal 5 menit)
