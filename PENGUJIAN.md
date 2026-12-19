# Dokumen Pengujian Aplikasi — BayarKitaBersama

Dokumen ini berisi rencana pengujian dan daftar skenario uji (*test cases*) fungsional maupun antarmuka untuk aplikasi **BayarKitaBersama** (**BayarKita**) mengacu pada spesifikasi di [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md).

> **Status Dokumen:** Rancangan / Siap Diuji (*Test Plan*). Pengujian dijalankan setelah file implementasi (`index.html`, `assets/css/style.css`, `assets/js/data.js`, `assets/js/utils.js`, `assets/js/app.js`) selesai dibangun.

---

## 1. Tujuan & Ruang Lingkup Pengujian

Pengujian bertujuan memastikan seluruh fitur *frontend*, validasi form, alur pembayaran simulasi, persistensi `LocalStorage`, dan responsivitas antarmuka berjalan sesuai rancangan:
1. Navigasi SPA antar *section* (Dashboard, Bayar Tagihan, Biaya Kuliah/SPP, Isi Pulsa & Paket Data, Riwayat Transaksi).
2. Validasi seluruh input pengguna (PLN, PDAM, Internet, Seminar/Event, NIM, Nomor HP, pilihan metode pembayaran, dan proteksi tagihan lunas).
3. Alur transaksi simulasi (cek data, hitung total, konfirmasi, *loading*, bukti pembayaran, dan metode VA / QRIS / Teller).
4. Penyimpanan, penampilan, dan penghapusan riwayat transaksi di `LocalStorage`.
5. Tata letak responsif pada layar desktop, tablet, dan ponsel.

---

## 2. Lingkungan & Prasyarat Pengujian

- **Browser Uji:** Google Chrome / Microsoft Edge / Mozilla Firefox versi terbaru.
- **Perangkat / Viewport:**
  - Desktop (`>= 1024px`, mis. `1366×768` atau `1440×900`)
  - Tablet (`768×1024`)
  - Mobile (`375×812` atau `390×844` melalui DevTools Device Toolbar)
- **Data Simulasi (`assets/js/data.js`):**
  - Minimal 5 nomor pelanggan PLN (termasuk minimal 1 status *unpaid* dan 1 status *paid/lunas* untuk uji penolakan).
  - Minimal 3 nomor pelanggan PDAM.
  - Minimal 3 nomor pelanggan Internet.
  - Data referensi Seminar/Event (alfanumerik).
  - Minimal 3 NIM mahasiswa (12 digit angka sesuai aturan validasi), masing-masing berisi 6–8 cicilan semester (kombinasi lunas & belum lunas).
  - Daftar 6 provider (Telkomsel, XL Axiata, Indosat Ooredoo, Tri, Smartfren, Axis) beserta prefix nomor HP, nominal pulsa, dan paket data.
  - Data 3 metode pembayaran (Virtual Account, QRIS, Teller/Kasir).

---

## 3. Matriks Skenario Pengujian Utama (Mengacu Bagian 14 Perancangan)

Tabel berikut memetakan 12 skenario utama dari [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md) ke ID uji terstruktur:

| ID Uji | Skenario Pengujian | Langkah Pengujian | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Membuka halaman aplikasi | 1. Buka `index.html` di browser.<br>2. Amati tampilan awal. | Halaman Dashboard/Beranda tampil utuh: identitas **BayarKita**, ringkasan saldo simulasi, banner info/promo, akses cepat layanan, dan menu navigasi tanpa error konsol. | `[ ] Belum Diuji` |
| **TC-02** | Memasukkan nomor pelanggan terdaftar | 1. Buka menu **Bayar Tagihan**.<br>2. Pilih kategori (mis. PLN/PDAM/Internet).<br>3. Masukkan nomor pelanggan terdaftar.<br>4. Klik **Cek Tagihan**. | Sistem menampilkan card detail tagihan: nama pelanggan, alamat/periode, tagihan pokok, denda (jika ada), total pembayaran, dan tanggal jatuh tempo. | `[ ] Belum Diuji` |
| **TC-03** | Memasukkan nomor pelanggan tidak terdaftar | 1. Buka menu **Bayar Tagihan**.<br>2. Masukkan nomor format valid namun tidak ada di data dummy.<br>3. Klik **Cek Tagihan**. | Sistem menampilkan pesan kesalahan bahwa data pelanggan tidak ditemukan dan tidak menampilkan detail tagihan. | `[ ] Belum Diuji` |
| **TC-04** | Memasukkan NIM tidak terdaftar | 1. Buka menu **Biaya Kuliah / SPP**.<br>2. Masukkan NIM 12 digit angka yang tidak terdaftar pada data simulasi.<br>3. Lakukan pengecekan. | Sistem menampilkan pesan bahwa NIM tidak ditemukan; daftar cicilan tidak ditampilkan. | `[ ] Belum Diuji` |
| **TC-05** | Memilih beberapa cicilan SPP | 1. Masukkan NIM terdaftar pada menu **Biaya Kuliah / SPP**.<br>2. Centang 2 atau lebih item cicilan berstatus belum lunas. | Sistem menghitung dan memperbarui total pembayaran secara otomatis sesuai jumlah nominal item yang dipilih. | `[ ] Belum Diuji` |
| **TC-06** | Membayar tagihan yang sudah lunas | 1. Cek nomor pelanggan atau NIM yang memiliki tagihan berstatus **Lunas**.<br>2. Coba pilih atau bayar tagihan tersebut. | Sistem menolak pembayaran ulang (tombol/checkbox dinonaktifkan dan/atau muncul peringatan bahwa tagihan sudah lunas). | `[ ] Belum Diuji` |
| **TC-07** | Memasukkan nomor HP tidak valid | 1. Buka menu **Isi Pulsa & Paket Data**.<br>2. Pilih provider.<br>3. Masukkan nomor HP tidak valid (mis. `< 10` digit, `> 13` digit, tidak diawali `08`, berisi huruf, atau prefix tidak cocok dengan provider). | Sistem menampilkan pesan validasi yang sesuai dan mencegah kelanjutan ke tahap pembayaran. | `[ ] Belum Diuji` |
| **TC-08** | Membayar tanpa memilih metode pembayaran | 1. Selesaikan pengisian layanan (Tagihan / SPP / Pulsa).<br>2. Jangan pilih metode pembayaran.<br>3. Klik tombol bayar / konfirmasi. | Sistem menolak proses dan menampilkan pesan yang meminta pengguna memilih metode pembayaran terlebih dahulu. | `[ ] Belum Diuji` |
| **TC-09** | Menyelesaikan transaksi simulasi | 1. Lengkapi data layanan valid.<br>2. Pilih salah satu metode pembayaran (VA / QRIS / Teller).<br>3. Klik **Bayar Sekarang** dan konfirmasi. | Sistem menampilkan indikator *loading* simulasi, kemudian menampilkan status transaksi berhasil beserta bukti pembayaran lengkap. | `[ ] Belum Diuji` |
| **TC-10** | Memuat ulang halaman (*Reload*) | 1. Lakukan minimal 1 transaksi hingga berhasil.<br>2. Buka **Riwayat Transaksi** untuk memastikan data tercatat.<br>3. Tekan `F5` / muat ulang halaman.<br>4. Buka kembali **Riwayat Transaksi**. | Data transaksi tetap tersimpan dan tampil kembali karena dibaca dari `LocalStorage` (`transactions`). | `[ ] Belum Diuji` |
| **TC-11** | Menghapus riwayat transaksi | 1. Pada halaman **Riwayat Transaksi** yang berisi data, klik tombol **Hapus Riwayat**.<br>2. Tolak pada dialog pertama (uji batal), lalu ulangi dan pilih setuju/konfirmasi hapus. | Riwayat tidak terhapus jika dibatalkan; setelah dikonfirmasi, seluruh riwayat terhapus dari tampilan dan `LocalStorage`. | `[ ] Belum Diuji` |
| **TC-12** | Membuka aplikasi pada ukuran layar berbeda | 1. Buka aplikasi pada resolusi Desktop (`>= 1024px`), Tablet (`768px`), dan Mobile (`375px`).<br>2. Periksa seluruh section, form, modal, dan tabel riwayat. | Tata letak menyesuaikan ukuran layar dengan rapi (Grid/Flexbox responsif), teks terbaca jelas, tidak ada elemen terpotong atau *horizontal overflow* berlebih. | `[ ] Belum Diuji` |

---

## 4. Skenario Pengujian Tambahan (Cakupan Detail Fitur & Validasi)

Selain 12 skenario utama di atas, berikut pengujian tambahan untuk memastikan seluruh ketentuan di Bagian 6, 7, dan 9 pada [perancangan.md](file:///c:/laragon/www/UAS_PEMROGRAMANWEB2/perancangan.md) terpenuhi:

### A. Validasi Input & Format (Bagian 9)
| ID Uji | Kasus Uji | Input Uji | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-13** | Input kosong pada form layanan | Kosongkan nomor pelanggan / NIM / nomor HP lalu klik cek/submit. | Muncul pesan kesalahan bahwa input tidak boleh kosong. | `[ ] Belum Diuji` |
| **TC-14** | Format nomor pelanggan PLN/PDAM/Internet salah | Masukkan huruf atau angka `< 8` digit (mis. `12345` atau `ABC12345`). | Muncul pesan validasi format (harus angka, panjang minimal 8–12 karakter). | `[ ] Belum Diuji` |
| **TC-15** | Nomor referensi Seminar/Event alfanumerik | Masukkan kode kombinasi huruf dan angka (mis. `SEM2026A01`). | Sistem menerima format alfanumerik dan melakukan pengecekan data simulasi. | `[ ] Belum Diuji` |
| **TC-16** | Format NIM bukan 12 digit angka | Masukkan NIM `< 12` digit, `> 12` digit, atau mengandung huruf. | Muncul pesan kesalahan bahwa NIM harus terdiri dari 12 digit angka. | `[ ] Belum Diuji` |

### B. Fitur Khusus SPP, Pulsa, dan Metode Pembayaran (Bagian 6 & 7)
| ID Uji | Kasus Uji | Langkah & Kondisi Uji | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-17** | Pencarian nomor tagihan SPP | Pada menu **Biaya Kuliah / SPP**, gunakan fitur pencarian nomor/kode tagihan dengan kode valid. | Sistem menampilkan detail kode tagihan, jenis tagihan, semester, dan status pembayaran. | `[ ] Belum Diuji` |
| **TC-18** | Pilihan nominal pulsa & nominal khusus | Pilih provider dan nomor HP valid, uji pilihan `Rp10.000`, `Rp25.000`, `Rp50.000`, `Rp100.000`, `Rp200.000`, serta nominal khusus/paket data. | Ringkasan menampilkan nomor tujuan, provider, produk, dan harga sesuai pilihan. | `[ ] Belum Diuji` |
| **TC-19** | Alur metode **Virtual Account** | Pilih metode **Virtual Account** dan pilih bank simulasi saat checkout. | Sistem menampilkan nomor Virtual Account simulasi dan instruksi pembayaran bank terkait. | `[ ] Belum Diuji` |
| **TC-20** | Alur metode **QRIS** | Pilih metode **QRIS** saat checkout. | Sistem menampilkan QR code simulasi/placeholder beserta penghitung waktu (*countdown timer*) 5 menit (`05:00` berjalan mundur). | `[ ] Belum Diuji` |
| **TC-21** | Alur metode **Teller / Kasir** | Pilih metode **Teller / Kasir** saat checkout. | Sistem menampilkan kode pembayaran simulasi dan informasi lokasi kantor atau kasir simulasi. | `[ ] Belum Diuji` |
| **TC-22** | Lihat detail riwayat transaksi | Klik salah satu baris/item transaksi di halaman **Riwayat Transaksi**. | Menampilkan detail transaksi (ID transaksi, tanggal, jenis layanan, nomor tujuan, total pembayaran, metode pembayaran, status). | `[ ] Belum Diuji` |

---

## 5. Pencatatan Hasil Pengujian (Template Laporan Eksekusi)

Setelah implementasi selesai dan seluruh skenario diuji, lengkapi ringkasan berikut sebagai bukti verifikasi proyek:

- **Tanggal Pengujian:** *(Diisi saat pengujian dilakukan)*
- **Penguji:** *(Nama / NIM)*
- **Fokus Layar Utama (Sesuai NIM):** *(Desktop untuk NIM ganjil / Mobile untuk NIM genap)*
- **Browser & Versi:** *(Contoh: Chrome xxx)*
- **Ringkasan Hasil:**
  - Total Skenario: `22` (`12` utama + `10` tambahan)
  - Lulus (*Pass*): `0 / 22` *(belum dieksekusi)*
  - Gagal (*Fail*): `0 / 22`
- **Daftar Temuan / Bug (jika ada):**
  1. *(Kosong — isi jika ditemukan ketidaksesuaian selama pengujian)*
