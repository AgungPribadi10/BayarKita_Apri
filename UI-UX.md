# Panduan Desain Antarmuka & Pengalaman Pengguna (UI/UX) — BayarKitaBersama

Dokumen ini menjabarkan spesifikasi antarmuka pengguna (*User Interface*) dan pengalaman pengguna (*User Experience*) untuk aplikasi **BayarKitaBersama** (**BayarKita**) berdasarkan acuan pada [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md).

---

## 1. Prinsip & Karakteristik Desain

1. **Aman & Terpercaya:** Menggunakan palet warna utama hijau atau *teal* yang merepresentasikan layanan keuangan yang bersih, aman, dan profesional.
2. **Konsisten & Sederhana:** Seluruh *section* SPA mengikuti pola komponen, tipografi, spasi, dan tombol aksi yang seragam sehingga pengguna (masyarakat umum maupun mahasiswa) mudah beradaptasi.
3. **Umpan Balik Jelas:** Setiap aksi penting (validasi input, proses pembayaran *loading*, sukses/gagal, penghapusan riwayat) memberikan respons visual yang tegas berupa pesan galat *inline*, modal konfirmasi, atau notifikasi status.
4. **Responsif Lintas Perangkat:** Menggunakan CSS Grid, Flexbox, dan *media queries* agar nyaman digunakan pada desktop, tablet, dan ponsel. Fokus ukuran layar utama mengikuti ketentuan NIM (**desktop** untuk NIM ganjil, **mobile** untuk NIM genap) tanpa mengabaikan *breakpoint* lainnya.

---

## 2. Sistem Desain (*Design System*)

### A. Palet Warna (*Color Tokens* Rekomendasi)
| Peran Warna | Nama / Referensi | Kode Hex (Rekomendasi) | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Primary** | Teal / Emerald Utama | `#0D9488` | Tombol aksi utama (*Bayar Sekarang*, *Cek Tagihan*), header aktif, highlight saldo |
| **Primary Hover** | Teal Gelap | `#0F766E` | State `:hover` / `:focus` tombol utama dan tautan aktif |
| **Primary Soft** | Mint / Teal Muda | `#CCFBF1` | Latar belakang badge kategori, ikon layanan, dan card terpilih |
| **Background** | Abu-abu Terang Bersih | `#F8FAFC` | Latar belakang halaman utama agar card lebih menonjol |
| **Surface / Card** | Putih | `#FFFFFF` | Latar belakang card tagihan, form, modal, dan tabel riwayat |
| **Text Primary** | Slate Gelap | `#0F172A` | Judul halaman, nominal pembayaran, teks utama |
| **Text Secondary** | Slate Abu | `#475569` | Label form, subjudul, keterangan periode |
| **Border / Divider** | Slate Terang | `#E2E8F0` | Garis tepi card, input, dan pemisah baris tabel |
| **Success** | Hijau | `#16A34A` | Status *Lunas*, *Berhasil*, notifikasi transaksi sukses |
| **Warning** | Kuning / Amber | `#D97706` | Status *Belum Lunas*, penghitung waktu QRIS, informasi denda |
| **Danger / Error** | Merah | `#DC2626` | Pesan validasi gagal, tombol hapus riwayat, status gagal |

### B. Tipografi
- **Font Utama:** *System UI* / *Sans-Serif* modern (`'Inter'`, `'Plus Jakarta Sans'`, atau `'Segoe UI', system-ui, sans-serif`) untuk keterbacaan angka dan teks yang tinggi.
- **Angka & Nominal:** Menggunakan gaya rata kanan pada tabel dan `font-variant-numeric: tabular-nums` agar deretan nominal Rupiah sejajar rapi.
- **Skala Hirarki:**
  - Judul Halaman (*Section Title*): `1.5rem` – `1.75rem`, *bold* (`700`).
  - Subjudul / Judul Card: `1.125rem`, *semi-bold* (`600`).
  - Teks Isi & Label Form: `0.9375rem` – `1rem` (`400` / `500`).
  - Keterangan Kecil / Helper Text: `0.8125rem` (`400`).

---

## 3. Arsitektur Navigasi (SPA)

Aplikasi bekerja sebagai *Single Page Application* (SPA) berbasis pergantian *section* melalui menu navigasi tanpa *reload* halaman:

1. **Beranda / Dashboard** — Ringkasan saldo simulasi, banner info/promo, akses cepat layanan.
2. **Bayar Tagihan** — Layanan PLN, PDAM, Internet, dan Seminar/Event.
3. **Biaya Kuliah / SPP** — Pencarian NIM, daftar cicilan semester, dan pencarian kode tagihan.
4. **Pulsa & Paket Data** — Pilihan 6 provider, input nomor HP, pilihan nominal/paket.
5. **Riwayat Transaksi** — Daftar transaksi dari `LocalStorage`, detail transaksi, dan hapus riwayat.

### Pola Navigasi Responsif
- **Desktop / Tablet Lebar:** *Top Navbar* dengan logo **BayarKita** di kiri, 5 menu navigasi di tengah/kanan, serta indikator saldo simulasi ringkas.
- **Mobile:** *Header* ringkas di atas ditambah menu *hamburger* atau *Bottom Navigation Bar* agar menu mudah dijangkau dengan ibu jari (*thumb-friendly*).

---

## 4. Rancangan Tata Letak per Halaman (*Wireframe & Flow*)

### A. Dashboard / Beranda
- **Header / Hero Ringkas:** Identitas aplikasi **BayarKitaBersama**, sapaan pengguna, serta *Card* **Ringkasan Saldo Simulasi** (misal format `Rp X.XXX.XXX`) dengan tombol pintas menuju layanan.
- **Banner Informasi / Promo Simulasi:** *Carousel* atau *banner* statis berwarna lembut berisi informasi penggunaan simulasi (mis. pengingat bahwa transaksi bersifat simulasi *frontend*).
- **Grid Akses Cepat Layanan:** 4–5 *Card* kategori layanan dengan ikon yang jelas:
  1. Bayar Tagihan (PLN, PDAM, Internet, Seminar/Event)
  2. Biaya Kuliah / SPP
  3. Isi Pulsa & Paket Data
  4. Riwayat Transaksi
- **Ringkasan Aktivitas Terbaru (Opsional):** Tautan cepat untuk melihat transaksi terakhir yang tersimpan di `LocalStorage`.

### B. Bayar Tagihan
Dibagi dalam tata letak 2 kolom pada desktop (kolom kiri: form input, kolom kanan: rincian tagihan & pembayaran) dan bertumpuk vertikal pada mobile:
1. **Pemilihan Kategori:** Tab atau *pill selector* untuk **PLN**, **PDAM**, **Internet**, dan **Seminar/Event**.
2. **Form Input:** Field nomor pelanggan / kode referensi (dengan contoh format *placeholder* sesuai kategori) + tombol **Cek Tagihan**.
3. **Card Detail Tagihan** (muncul setelah pengecekan berhasil):
   - Nama pelanggan
   - Alamat atau periode tagihan
   - Tagihan pokok
   - Denda (ditampilkan jika ada)
   - Total pembayaran (ditebalkan)
   - Tanggal jatuh tempo
   - Badge status (*Belum Lunas* / *Lunas* — jika *Lunas*, tombol bayar dinonaktifkan/ditolak)
4. **Pemilihan Metode Pembayaran & Aksi:** Radio card untuk Virtual Account, QRIS, atau Teller/Kasir + tombol **Bayar Sekarang**.

### C. Biaya Kuliah / SPP
1. **Panel Pencarian Mahasiswa & Tagihan:**
   - Input **NIM** (12 digit angka) + tombol cek untuk memuat daftar cicilan mahasiswa.
   - Tab/input sekunder **Cari Nomor Tagihan** untuk menampilkan kode tagihan, jenis tagihan, semester, dan status pembayaran secara spesifik.
2. **Tabel / Daftar Cicilan Semester (6–8 Item):**
   - Setiap item menampilkan: checkbox pilih (nonaktif jika sudah *Lunas*), nomor/kode tagihan, deskripsi cicilan, nominal pembayaran, dan badge status (*Lunas* / *Belum Lunas*).
3. **Bar Ringkasan Total Otomatis (*Sticky Summary*):**
   - Menampilkan jumlah item terpilih dan total tagihan yang dihitung otomatis setiap kali checkbox berubah.
   - Pemilih metode pembayaran + tombol lanjutkan pembayaran.

### D. Isi Pulsa dan Paket Data
1. **Pemilihan Provider:** 6 kartu pilihan (*Telkomsel*, *XL Axiata*, *Indosat Ooredoo*, *Tri (3)*, *Smartfren*, *Axis*).
2. **Input Nomor HP:** Field nomor tujuan (10–13 digit diawali `08`) dengan validasi kecocokan *prefix* terhadap provider yang dipilih serta umpan balik galat *inline*.
3. **Pilihan Produk (Tab Pulsa / Paket Data):**
   - *Grid* nominal pulsa: `Rp10.000`, `Rp25.000`, `Rp50.000`, `Rp100.000`, `Rp200.000`, ditambah opsi nominal khusus tambahan.
   - Daftar pilihan paket data (nama paket, kuota/masa aktif, harga).
4. **Panel Ringkasan Pembelian:** Nomor tujuan, provider, nama produk, harga total, pilihan metode pembayaran, dan tombol konfirmasi.

### E. Riwayat Transaksi
1. **Toolbar Atas:** Judul halaman, jumlah transaksi tersimpan, dan tombol **Hapus Riwayat** (berwarna merah/outline bahaya) yang memicu modal konfirmasi sebelum menghapus data di `LocalStorage`.
2. **Tampilan Daftar / Tabel:**
   - Desktop: Tabel penuh berisi kolom *ID Transaksi*, *Tanggal*, *Jenis Layanan*, *Nomor Pelanggan / Tujuan*, *Total Pembayaran*, *Metode*, *Status*, dan tombol *Lihat Detail*.
   - Mobile: Transformasi tabel menjadi daftar *Card* ringkas agar tidak terjadi *horizontal scroll* yang mengganggu.
3. **Empty State:** Ilustrasi/pesan ramah saat riwayat kosong (*"Belum ada riwayat transaksi"*) dengan tombol menuju layanan.

---

## 5. Komponen UI Wajib & Interaksi Transaksi

Mengacu pada Bagian 7, 8, dan 11 pada [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md), berikut daftar komponen inti beserta perilakunya:

1. **Navbar / Menu Navigasi:** Menandai halaman aktif secara visual (*active state*).
2. **Card Kategori Layanan:** Efek *hover* ringan (elevasi bayangan/border teal) dan ikon representatif.
3. **Form Input & Tombol Aksi:** Label jelas, indikator fokus yang aksesibel, serta state *error* (border merah + teks penjelasan di bawah input).
4. **Card Detail Tagihan:** Pemisahan visual antara informasi pelanggan dan rincian biaya agar mudah dipindai (*scannable*).
5. **Pilihan Metode Pembayaran (3 Opsi Simulasi):**
   - **Virtual Account:** Dropdown/pilihan bank simulasi -> menampilkan nomor VA simulasi + daftar langkah/instruksi pembayaran.
   - **QRIS:** Menampilkan gambar QR code simulasi/placeholder + *countdown timer* aktif 5 menit (`05:00` berjalan mundur).
   - **Teller / Kasir:** Menampilkan kode pembayaran unik + informasi lokasi kantor/kasir simulasi.
6. **Modal Konfirmasi:** Muncul sebelum eksekusi pembayaran atau penghapusan seluruh riwayat untuk mencegah klik tidak disengaja.
7. **Indikator Loading Simulasi:** Overlay atau spinner pada tombol/modal saat sistem menyimulasikan pemrosesan pembayaran.
8. **Notifikasi Berhasil / Gagal:** Toast atau banner alert dengan warna semantik hijau (berhasil) atau merah (gagal) dan tombol tutup.
9. **Tampilan Bukti Pembayaran (*Receipt*):** Kartu menyerupai struk digital berisi ID Transaksi, waktu transaksi, layanan, nomor tujuan, rincian nominal, metode pembayaran, status **Berhasil (Simulasi)**, dan tombol kembali / lihat riwayat.

---

## 6. Spesifikasi Responsivitas & Breakpoint

| Perangkat | Rentang Lebar Layar | Penyesuaian Tata Letak |
| :--- | :--- | :--- |
| **Mobile** | `< 640px` | Layout 1 kolom, navigasi ringkas (drawer/bottom bar), grid pulsa 2 kolom, tabel riwayat berubah menjadi *card list*, modal *full-width* dengan padding nyaman. |
| **Tablet** | `640px – 1023px` | Grid akses cepat 2 kolom, form dan detail tagihan menyesuaikan ruang vertikal/2 kolom ringan. |
| **Desktop** | `>= 1024px` | Kontainer utama terpusat (`max-width: 1120px – 1200px`), grid layanan 4 kolom, tata letak form & ringkasan tagihan berdampingan (2 kolom), tabel riwayat lengkap. |

> **Catatan Tugas:** Pastikan pengujian visual utama memprioritaskan *viewport* sesuai ketentuan NIM mahasiswa (Desktop untuk NIM ganjil, Mobile untuk NIM genap), serta menyiapkan screenshot pada **keduanya (Desktop dan Mobile)** untuk kebutuhan dokumentasi pengumpulan.
