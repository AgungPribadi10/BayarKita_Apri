# Perancangan Proyek UAS Pemrograman Web 2

## 1. Identitas Proyek

-   **Nama aplikasi:** BayarKitaBersama
-   **Judul proyek:** Aplikasi Web Pembayaran Tagihan Multi-Layanan dan
    Pengisian Pulsa
-   **Jenis aplikasi:** Frontend web (client-side)
-   **Teknologi:** HTML5, CSS3, dan Vanilla JavaScript (ES6+)
-   **Penyimpanan data:** LocalStorage
-   **Metode pengerjaan:** Single Page Application (SPA) sederhana
    menggunakan navigasi menu/section.

## 2. Latar Belakang

Pembayaran tagihan rutin dan pembelian pulsa merupakan kebutuhan yang
sering dilakukan masyarakat. Proses pembayaran yang berbeda-beda dapat
membuat pengguna perlu membuka beberapa layanan. Oleh karena itu, dibuat
aplikasi **BayarKitaBersama** sebagai simulasi layanan pembayaran dalam satu
tampilan web. Pengguna dapat melihat dan melakukan simulasi pembayaran
tagihan, biaya kuliah, serta pembelian pulsa atau paket data.

Aplikasi ini hanya berjalan di sisi frontend. Data pelanggan dan
transaksi menggunakan data simulasi, sehingga tidak terhubung dengan
server, database, maupun sistem pembayaran sungguhan.

## 3. Tujuan

1.  Membuat antarmuka pembayaran yang sederhana, modern, dan mudah
    digunakan.
2.  Mengimplementasikan validasi form menggunakan JavaScript.
3.  Menampilkan data secara dinamis berdasarkan input pengguna.
4.  Menerapkan penyimpanan riwayat transaksi menggunakan LocalStorage.
5.  Membuat alur transaksi mulai dari input, pengecekan, pemilihan
    metode pembayaran, konfirmasi, hingga bukti transaksi.
6.  Menerapkan desain responsif agar aplikasi dapat digunakan melalui
    desktop, tablet, dan ponsel.

## 4. Deskripsi Aplikasi

BayarKita merupakan aplikasi web simulasi pembayaran berbagai kebutuhan.
Pengguna dapat memilih jenis layanan, memasukkan nomor pelanggan atau
nomor tujuan, melihat detail tagihan atau pembelian, memilih metode
pembayaran, lalu menyelesaikan transaksi simulasi.

Metode pembayaran yang disediakan adalah Virtual Account, QRIS, dan
pembayaran melalui teller/kasir. Setelah transaksi berhasil, aplikasi
menampilkan bukti pembayaran dan menyimpan data transaksi ke
LocalStorage.

## 5. Target Pengguna

Target pengguna aplikasi adalah masyarakat umum dan mahasiswa yang
membutuhkan simulasi layanan pembayaran tagihan, pembayaran biaya
kuliah, serta pembelian pulsa dan paket data.

## 6. Rancangan Halaman dan Fitur

### A. Dashboard / Beranda

Menampilkan: - Nama dan identitas aplikasi BayarKita. - Ringkasan saldo
simulasi. - Akses cepat menuju layanan pembayaran. - Banner informasi
atau promo simulasi. - Navigasi menuju halaman layanan dan riwayat
transaksi.

### B. Bayar Tagihan

Menyediakan kategori layanan: - Listrik (PLN). - Air (PDAM). -
Internet. - Seminar/Event.

Alur penggunaan: 1. Pengguna memilih kategori tagihan. 2. Pengguna
memasukkan nomor pelanggan atau kode referensi. 3. Pengguna menekan
tombol **Cek Tagihan**. 4. Sistem memvalidasi input dan menampilkan
detail tagihan dari data simulasi. 5. Pengguna memilih metode
pembayaran. 6. Pengguna menekan tombol **Bayar Sekarang**. 7. Sistem
menampilkan proses loading, kemudian hasil transaksi dan bukti
pembayaran.

Detail tagihan menampilkan nama pelanggan, alamat atau periode tagihan,
jumlah tagihan pokok, denda jika ada, total pembayaran, dan tanggal
jatuh tempo.

### C. Biaya Kuliah / SPP

Fitur ini digunakan untuk melihat dan membayar cicilan biaya kuliah.

Alur penggunaan: 1. Pengguna memasukkan NIM. 2. Sistem memeriksa format
dan kecocokan NIM dengan data simulasi. 3. Jika NIM terdaftar, sistem
menampilkan daftar cicilan semester. 4. Pengguna memilih satu atau
beberapa tagihan yang belum lunas. 5. Sistem menghitung total pembayaran
secara otomatis. 6. Pengguna memilih metode pembayaran dan melanjutkan
proses pembayaran. 7. Sistem menampilkan bukti transaksi setelah
pembayaran simulasi berhasil.

Daftar cicilan dirancang berisi 6--8 item dengan informasi nomor,
deskripsi, jumlah pembayaran, status lunas/belum lunas, dan pilihan
pembayaran. Tagihan yang sudah lunas tidak dapat dibayar kembali.

Fitur pencarian nomor tagihan juga disediakan untuk menampilkan detail
kode tagihan, jenis tagihan, semester, dan status pembayaran.

### D. Isi Pulsa dan Paket Data

Menyediakan pilihan provider: - Telkomsel. - XL Axiata. - Indosat
Ooredoo. - Tri (3). - Smartfren. - Axis.

Alur penggunaan: 1. Pengguna memilih provider. 2. Pengguna memasukkan
nomor HP. 3. Sistem memvalidasi nomor dan mencocokkan prefix dengan
provider. 4. Pengguna memilih nominal pulsa atau paket data. 5. Sistem
menampilkan ringkasan nomor tujuan, provider, produk, dan harga. 6.
Pengguna memilih metode pembayaran. 7. Pengguna mengonfirmasi
pembayaran. 8. Sistem menampilkan hasil dan bukti transaksi.

Pilihan nominal pulsa meliputi Rp10.000, Rp25.000, Rp50.000, Rp100.000,
dan Rp200.000. Nominal khusus dapat disediakan sebagai pilihan tambahan.

### E. Riwayat Transaksi

Menampilkan daftar transaksi yang pernah dilakukan pengguna. Data
diambil dari LocalStorage dan ditampilkan secara dinamis.

Informasi riwayat meliputi: - ID transaksi. - Tanggal transaksi. - Jenis
layanan. - Nomor pelanggan atau nomor tujuan. - Total pembayaran. -
Metode pembayaran. - Status transaksi.

Pengguna dapat melihat detail transaksi dan menghapus seluruh riwayat
melalui tombol hapus dengan konfirmasi terlebih dahulu.

## 7. Rancangan Metode Pembayaran

Aplikasi menyediakan tiga metode pembayaran simulasi:

1.  **Virtual Account**\
    Sistem membuat nomor Virtual Account simulasi dan menampilkan
    instruksi pembayaran melalui bank yang dipilih.

2.  **QRIS**\
    Sistem menampilkan QR code simulasi atau gambar placeholder serta
    penghitung waktu pembayaran selama lima menit.

3.  **Teller / Kasir**\
    Sistem menampilkan kode pembayaran dan informasi lokasi kantor atau
    kasir simulasi.

Ketiga metode tersebut tidak memproses uang sungguhan. Seluruh proses
hanya digunakan untuk memperagakan alur pembayaran pada aplikasi
frontend.

## 8. Rancangan Alur Sistem

Alur umum transaksi:

1.  Pengguna membuka aplikasi BayarKita.
2.  Pengguna memilih layanan yang dibutuhkan.
3.  Pengguna mengisi data pada formulir.
4.  Sistem memvalidasi data yang dimasukkan.
5.  Sistem menampilkan detail tagihan atau produk.
6.  Pengguna memilih metode pembayaran.
7.  Pengguna mengonfirmasi pembayaran.
8.  Sistem menampilkan loading sebagai simulasi proses.
9.  Sistem menampilkan status transaksi dan bukti pembayaran.
10. Sistem menyimpan transaksi ke LocalStorage.
11. Riwayat transaksi diperbarui secara otomatis.

## 9. Rancangan Validasi

Validasi dilakukan agar data yang dimasukkan sesuai ketentuan.

  -----------------------------------------------------------------------
  Data                                Ketentuan
  ----------------------------------- -----------------------------------
  Nomor pelanggan PLN, PDAM, dan      Angka dengan panjang sesuai
  Internet                            ketentuan input, minimal 8--12
                                      karakter

  Nomor referensi Seminar/Event       Dapat menggunakan huruf dan angka

  NIM                                 12 digit angka

  Nomor HP                            10--13 digit dan diawali angka 08

  Metode pembayaran                   Wajib dipilih sebelum pembayaran

  Tagihan                             Tagihan yang sudah lunas tidak
                                      dapat dibayar kembali
  -----------------------------------------------------------------------

Pesan kesalahan ditampilkan apabila input kosong, format tidak sesuai,
nomor tidak terdaftar, atau pengguna belum memilih metode pembayaran.

## 10. Rancangan Data Simulasi

Data disimpan dalam file JavaScript dan digunakan sebagai data dummy
aplikasi.

Data yang disiapkan meliputi: - Minimal 5 nomor pelanggan PLN dengan
jumlah tagihan berbeda. - Minimal 3 nomor pelanggan PDAM. - Minimal 3
nomor pelanggan Internet. - Minimal 3 data NIM, masing-masing memiliki
6--8 cicilan semester. - Data provider dan prefix nomor HP. - Data
nominal pulsa dan paket data. - Data metode pembayaran.

Contoh struktur data:

``` javascript
const billData = {
  pln: {
    "123456789012": {
      name: "Pelanggan Contoh",
      amount: 245000,
      status: "unpaid"
    }
  },
  spp: {
    "202310001": [
      {
        id: 1,
        desc: "Cicilan SPP 1",
        amount: 2500000,
        status: "unpaid"
      }
    ]
  }
};
```

Data di atas merupakan contoh struktur. Data lengkap akan disesuaikan
dengan kebutuhan fitur aplikasi.

## 11. Rancangan Tampilan (UI/UX)

Aplikasi menggunakan desain modern dengan warna utama hijau atau teal
untuk memberikan kesan aman dan terpercaya. Tampilan dirancang konsisten
pada setiap halaman dengan memperhatikan kemudahan penggunaan.

Komponen tampilan meliputi: - Navbar atau menu navigasi. - Card kategori
layanan. - Form input dan tombol aksi. - Card detail tagihan. - Pilihan
metode pembayaran. - Modal konfirmasi. - Notifikasi berhasil atau
gagal. - Tabel riwayat transaksi. - Tampilan bukti pembayaran.

Layout dibuat responsif menggunakan CSS Grid, Flexbox, dan media
queries. Fokus ukuran layar utama mengikuti ketentuan NIM: desktop untuk
NIM ganjil dan mobile untuk NIM genap, tanpa mengabaikan tampilan pada
ukuran layar lainnya.

## 12. Rancangan Teknologi dan Struktur Folder

Teknologi yang digunakan: - **HTML5:** menyusun struktur halaman. -
**CSS3:** mengatur warna, layout, animasi, dan responsivitas. -
**Vanilla JavaScript:** mengatur navigasi, event, validasi, perhitungan,
dan render data. - **LocalStorage:** menyimpan riwayat transaksi pada
browser.

Struktur folder yang direncanakan:

``` text
bayarkita/
├── index.html
├── README.md
├── perancangan.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── data.js
│   │   ├── utils.js
│   │   └── app.js
│   └── images/
│       └── logo.png
```

Keterangan: - `index.html` berisi struktur utama aplikasi. - `style.css`
mengatur desain dan responsivitas. - `data.js` berisi data tagihan, data
SPP, provider, dan produk. - `utils.js` berisi fungsi bantuan seperti
validasi dan format rupiah. - `app.js` mengatur navigasi, interaksi
pengguna, proses transaksi, dan riwayat. - `assets/images/` menyimpan
gambar atau logo aplikasi.

## 13. Pengelolaan LocalStorage

LocalStorage digunakan untuk menyimpan data transaksi agar tetap
tersedia ketika halaman dimuat ulang pada browser yang sama.

Data yang disimpan antara lain ID transaksi, tanggal, jenis layanan,
nomor tujuan, nominal, metode pembayaran, dan status transaksi.

Contoh penggunaan:

``` javascript
localStorage.setItem("transactions", JSON.stringify(transactions));

const savedTransactions = JSON.parse(
  localStorage.getItem("transactions")
) || [];
```

## 14. Pengujian Aplikasi

Pengujian dilakukan untuk memastikan setiap fitur berjalan sesuai
rancangan.

  -----------------------------------------------------------------------
  No.                     Skenario Pengujian      Hasil yang Diharapkan
  ----------------------- ----------------------- -----------------------
  1                       Membuka halaman         Dashboard tampil dengan
                          aplikasi                baik

  2                       Memasukkan nomor        Detail tagihan
                          pelanggan terdaftar     ditampilkan

  3                       Memasukkan nomor        Pesan data tidak
                          pelanggan tidak         ditemukan
                          terdaftar               

  4                       Memasukkan NIM tidak    Pesan NIM tidak
                          terdaftar               ditemukan

  5                       Memilih beberapa        Total pembayaran
                          cicilan SPP             dihitung otomatis

  6                       Membayar tagihan yang   Sistem menolak
                          sudah lunas             pembayaran

  7                       Memasukkan nomor HP     Pesan validasi
                          tidak valid             ditampilkan

  8                       Membayar tanpa memilih  Sistem meminta metode
                          metode                  pembayaran

  9                       Menyelesaikan transaksi Bukti pembayaran
                          simulasi                ditampilkan

  10                      Memuat ulang halaman    Riwayat transaksi tetap
                                                  tersimpan

  11                      Menghapus riwayat       Riwayat dihapus setelah
                          transaksi               konfirmasi

  12                      Membuka aplikasi pada   Tampilan menyesuaikan
                          ukuran layar berbeda    ukuran layar
  -----------------------------------------------------------------------

## 15. Dokumentasi dan Pengumpulan

Dokumentasi proyek akan dilengkapi dengan: 1. Source code aplikasi dalam
folder atau ZIP, atau repository GitHub yang dapat diakses. 2.
`README.md` berisi nama aplikasi, deskripsi, cara menjalankan, dan
daftar fitur. 3. Screenshot tampilan aplikasi pada desktop dan mobile.
4. Link demo apabila aplikasi diunggah ke GitHub Pages atau Netlify. 5.
Video tutorial penggunaan aplikasi dengan durasi maksimal lima menit
sesuai ketentuan tugas.

## 16. Kesimpulan

Aplikasi BayarKita dirancang sebagai aplikasi frontend untuk simulasi
pembayaran tagihan multi-layanan, biaya kuliah, serta pengisian pulsa
dan paket data. Aplikasi menggunakan HTML, CSS, dan Vanilla JavaScript
dengan penyimpanan LocalStorage. Melalui rancangan ini, diharapkan
seluruh proses mulai dari pengisian data, validasi, pengecekan tagihan,
pemilihan metode pembayaran, konfirmasi, hingga penyimpanan riwayat
dapat berjalan secara interaktif dan mudah digunakan.
