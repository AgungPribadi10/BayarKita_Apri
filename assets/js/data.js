/**
 * Data Simulasi Aplikasi BayarKitaBersama
 * Seluruh data bersifat dummy untuk keperluan simulasi frontend.
 */

const INITIAL_SIMULATION_BALANCE = 15000000;

const BILL_CATEGORIES = {
  pln: {
    id: "pln",
    label: "Listrik (PLN)",
    placeholder: "Contoh: 123456789012 (8-12 digit angka)",
    helper: "Masukkan 8–12 digit angka nomor pelanggan / IDPEL PLN."
  },
  pdam: {
    id: "pdam",
    label: "Air (PDAM)",
    placeholder: "Contoh: 8810023456 (8-12 digit angka)",
    helper: "Masukkan 8–12 digit angka nomor pelanggan PDAM."
  },
  internet: {
    id: "internet",
    label: "Internet",
    placeholder: "Contoh: 141098765432 (8-12 digit angka)",
    helper: "Masukkan 8–12 digit angka ID pelanggan layanan Internet."
  },
  seminar: {
    id: "seminar",
    label: "Seminar / Event",
    placeholder: "Contoh: SEM2026A01 (huruf & angka)",
    helper: "Masukkan kode referensi pendaftaran (kombinasi huruf dan angka)."
  }
};

const BILL_DATA = {
  pln: {
    "123456789012": {
      name: "Budi Santoso",
      addressOrPeriod: "Jl. Melati No. 14, Bandung • Periode Desember 2026",
      amount: 245000,
      fine: 0,
      dueDate: "20 Desember 2026",
      status: "unpaid"
    },
    "123456789013": {
      name: "Siti Aminah",
      addressOrPeriod: "Jl. Kenanga No. 8, Surabaya • Periode Desember 2026",
      amount: 412500,
      fine: 15000,
      dueDate: "15 Desember 2026",
      status: "unpaid"
    },
    "530012345678": {
      name: "Ahmad Fauzi",
      addressOrPeriod: "Perum Griya Asri Blok B4 • Periode Desember 2026",
      amount: 178000,
      fine: 0,
      dueDate: "22 Desember 2026",
      status: "unpaid"
    },
    "540098765432": {
      name: "Dewi Lestari",
      addressOrPeriod: "Jl. Diponegoro No. 55, Semarang • Periode Desember 2026",
      amount: 589000,
      fine: 25000,
      dueDate: "10 Desember 2026",
      status: "unpaid"
    },
    "112233445566": {
      name: "Rudi Hartono",
      addressOrPeriod: "Jl. Sudirman No. 21, Jakarta • Periode Desember 2026",
      amount: 315000,
      fine: 0,
      dueDate: "20 Desember 2026",
      status: "paid"
    }
  },
  pdam: {
    "8810023456": {
      name: "Nadia Putri",
      addressOrPeriod: "PDAM Tirtawening • Periode Desember 2026",
      amount: 98500,
      fine: 0,
      dueDate: "20 Desember 2026",
      status: "unpaid"
    },
    "8810023457": {
      name: "Hendra Wijaya",
      addressOrPeriod: "PDAM Surya Sembada • Periode Desember 2026",
      amount: 146000,
      fine: 10000,
      dueDate: "12 Desember 2026",
      status: "unpaid"
    },
    "8810099988": {
      name: "Ratna Sari",
      addressOrPeriod: "PDAM Jaya • Periode Desember 2026",
      amount: 112000,
      fine: 0,
      dueDate: "20 Desember 2026",
      status: "paid"
    }
  },
  internet: {
    "141098765432": {
      name: "Andi Pratama",
      addressOrPeriod: "Paket Fiber 50 Mbps • Periode Desember 2026",
      amount: 345000,
      fine: 0,
      dueDate: "25 Desember 2026",
      status: "unpaid"
    },
    "141098765433": {
      name: "Maya Kusuma",
      addressOrPeriod: "Paket Fiber 100 Mbps • Periode Desember 2026",
      amount: 495000,
      fine: 20000,
      dueDate: "14 Desember 2026",
      status: "unpaid"
    },
    "141011223344": {
      name: "Farhan Akbar",
      addressOrPeriod: "Paket Home 30 Mbps • Periode Desember 2026",
      amount: 275000,
      fine: 0,
      dueDate: "25 Desember 2026",
      status: "paid"
    }
  },
  seminar: {
    "SEM2026A01": {
      name: "Ainun Naim",
      addressOrPeriod: "Seminar Nasional Web Modern 2026 • Tiket Reguler",
      amount: 150000,
      fine: 0,
      dueDate: "24 Desember 2026",
      status: "unpaid"
    },
    "CONF2026B12": {
      name: "Rizky Ramadhan",
      addressOrPeriod: "Tech & Cloud Summit 2026 • Tiket Mahasiswa",
      amount: 100000,
      fine: 0,
      dueDate: "28 Desember 2026",
      status: "unpaid"
    },
    "WKSHP2026C05": {
      name: "Clara Oktavia",
      addressOrPeriod: "UI/UX Design Bootcamp • Batch 4",
      amount: 200000,
      fine: 0,
      dueDate: "18 Desember 2026",
      status: "paid"
    }
  }
};

const SPP_DATA = {
  "202310001001": {
    studentName: "Muhammad Rizki Pratama",
    faculty: "Teknik Informatika • Angkatan 2023",
    installments: [
      { id: 1, code: "SPP-2023-01", desc: "Cicilan SPP Semester 1", type: "SPP Pokok", semester: "Ganjil 2023/2024", amount: 2500000, status: "paid" },
      { id: 2, code: "SPP-2023-02", desc: "Cicilan SPP Semester 2", type: "SPP Pokok", semester: "Genap 2023/2024", amount: 2500000, status: "paid" },
      { id: 3, code: "SPP-2024-03", desc: "Cicilan SPP Semester 3", type: "SPP Pokok", semester: "Ganjil 2024/2025", amount: 2650000, status: "paid" },
      { id: 4, code: "SPP-2024-04", desc: "Cicilan SPP Semester 4", type: "SPP Pokok", semester: "Genap 2024/2025", amount: 2650000, status: "unpaid" },
      { id: 5, code: "SPP-2025-05", desc: "Cicilan SPP Semester 5", type: "SPP Pokok", semester: "Ganjil 2025/2026", amount: 2750000, status: "unpaid" },
      { id: 6, code: "LAB-2025-01", desc: "Biaya Praktikum & Lab", type: "Praktikum", semester: "Ganjil 2025/2026", amount: 450000, status: "unpaid" },
      { id: 7, code: "SPP-2026-06", desc: "Cicilan SPP Semester 6", type: "SPP Pokok", semester: "Genap 2025/2026", amount: 2750000, status: "unpaid" }
    ]
  },
  "202310001002": {
    studentName: "Salsabila Putri Maharani",
    faculty: "Sistem Informasi • Angkatan 2023",
    installments: [
      { id: 1, code: "SPP-SI-01", desc: "Cicilan SPP Tahap 1", type: "SPP Pokok", semester: "Ganjil 2023/2024", amount: 2300000, status: "paid" },
      { id: 2, code: "SPP-SI-02", desc: "Cicilan SPP Tahap 2", type: "SPP Pokok", semester: "Genap 2023/2024", amount: 2300000, status: "paid" },
      { id: 3, code: "SPP-SI-03", desc: "Cicilan SPP Tahap 3", type: "SPP Pokok", semester: "Ganjil 2024/2025", amount: 2400000, status: "paid" },
      { id: 4, code: "SPP-SI-04", desc: "Cicilan SPP Tahap 4", type: "SPP Pokok", semester: "Genap 2024/2025", amount: 2400000, status: "paid" },
      { id: 5, code: "SPP-SI-05", desc: "Cicilan SPP Tahap 5", type: "SPP Pokok", semester: "Ganjil 2025/2026", amount: 2450000, status: "unpaid" },
      { id: 6, code: "SPP-SI-06", desc: "Cicilan SPP Tahap 6", type: "SPP Pokok", semester: "Genap 2025/2026", amount: 2450000, status: "unpaid" },
      { id: 7, code: "WIS-SI-07", desc: "Biaya Sidang & Yudisium", type: "Administrasi Akhir", semester: "Genap 2025/2026", amount: 850000, status: "unpaid" },
      { id: 8, code: "KRS-SI-08", desc: "Biaya SKS Tambahan", type: "SKS", semester: "Genap 2025/2026", amount: 350000, status: "unpaid" }
    ]
  },
  "202410002003": {
    studentName: "Bagus Adi Nugroho",
    faculty: "Manajemen Informatika • Angkatan 2024",
    installments: [
      { id: 1, code: "SPP-MI-01", desc: "Registrasi & SPP Semester 1", type: "SPP Pokok", semester: "Ganjil 2024/2025", amount: 2100000, status: "paid" },
      { id: 2, code: "SPP-MI-02", desc: "Cicilan SPP Semester 2", type: "SPP Pokok", semester: "Genap 2024/2025", amount: 2100000, status: "paid" },
      { id: 3, code: "SPP-MI-03", desc: "Cicilan SPP Semester 3", type: "SPP Pokok", semester: "Ganjil 2025/2026", amount: 2200000, status: "unpaid" },
      { id: 4, code: "LAB-MI-04", desc: "Biaya Modul & Lab Jaringan", type: "Praktikum", semester: "Ganjil 2025/2026", amount: 350000, status: "unpaid" },
      { id: 5, code: "SPP-MI-05", desc: "Cicilan SPP Semester 4", type: "SPP Pokok", semester: "Genap 2025/2026", amount: 2200000, status: "unpaid" },
      { id: 6, code: "PKL-MI-06", desc: "Biaya Magang / PKL", type: "Kegiatan Lapangan", semester: "Genap 2025/2026", amount: 600000, status: "unpaid" }
    ]
  }
};

const PROVIDERS = [
  {
    id: "telkomsel",
    name: "Telkomsel",
    color: "#dc2626",
    prefixes: ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
    sample: "081234567890"
  },
  {
    id: "xl",
    name: "XL Axiata",
    color: "#2563eb",
    prefixes: ["0817", "0818", "0819", "0859", "0877", "0878"],
    sample: "081876543210"
  },
  {
    id: "indosat",
    name: "Indosat Ooredoo",
    color: "#eab308",
    prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],
    sample: "085612345678"
  },
  {
    id: "tri",
    name: "Tri (3)",
    color: "#7c3aed",
    prefixes: ["0895", "0896", "0897", "0898", "0899"],
    sample: "089612345678"
  },
  {
    id: "smartfren",
    name: "Smartfren",
    color: "#db2777",
    prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"],
    sample: "088112345678"
  },
  {
    id: "axis",
    name: "Axis",
    color: "#9333ea",
    prefixes: ["0831", "0832", "0833", "0838"],
    sample: "083812345678"
  }
];

const PULSA_PRODUCTS = [
  { id: "pulsa-10", label: "Pulsa Rp10.000", desc: "Masa aktif +15 hari", price: 11500 },
  { id: "pulsa-25", label: "Pulsa Rp25.000", desc: "Masa aktif +30 hari", price: 26500 },
  { id: "pulsa-50", label: "Pulsa Rp50.000", desc: "Masa aktif +45 hari", price: 51500 },
  { id: "pulsa-100", label: "Pulsa Rp100.000", desc: "Masa aktif +60 hari", price: 101500 },
  { id: "pulsa-200", label: "Pulsa Rp200.000", desc: "Masa aktif +90 hari", price: 201500 }
];

const DATA_PACKAGES = [
  { id: "data-5gb", label: "Paket Hemat 5 GB", desc: "Kuota Utama 5 GB • 7 Hari", price: 22000 },
  { id: "data-12gb", label: "Paket Bulanan 12 GB", desc: "Kuota Utama 12 GB • 30 Hari", price: 48000 },
  { id: "data-25gb", label: "Paket Puas 25 GB", desc: "25 GB + Nelpon Sesama • 30 Hari", price: 78000 },
  { id: "data-50gb", label: "Paket Super 50 GB", desc: "50 GB All Jaringan • 30 Hari", price: 115000 },
  { id: "data-80gb", label: "Paket Unlimited 80 GB", desc: "80 GB + Akses Streaming • 30 Hari", price: 155000 }
];

const PAYMENT_METHODS = [
  {
    id: "va",
    name: "Virtual Account",
    desc: "Transfer otomatis via nomor Virtual Account bank pilihan",
    banks: [
      { id: "bca", name: "BCA Virtual Account", prefix: "3901" },
      { id: "mandiri", name: "Mandiri Virtual Account", prefix: "8950" },
      { id: "bni", name: "BNI Virtual Account", prefix: "8808" },
      { id: "bri", name: "BRI Virtual Account", prefix: "7701" }
    ],
    instructions: [
      "Masuk ke aplikasi Mobile Banking atau ATM bank yang dipilih.",
      "Pilih menu Transfer > Virtual Account.",
      "Masukkan nomor Virtual Account simulasi di atas.",
      "Periksa nominal tagihan dan konfirmasi pembayaran."
    ]
  },
  {
    id: "qris",
    name: "QRIS",
    desc: "Scan kode QR simulasi dengan batas waktu 5 menit",
    instructions: [
      "Buka aplikasi e-wallet atau mobile banking yang mendukung QRIS.",
      "Pindai kode QR simulasi sebelum batas waktu 5 menit berakhir.",
      "Pastikan nama merchant BayarKitaBersama dan nominal sudah sesuai."
    ]
  },
  {
    id: "teller",
    name: "Teller / Kasir",
    desc: "Bayar tunai di gerai mitra atau loket kasir simulasi",
    locations: [
      "Loket BayarKita Center — Kampus Terpadu Lt. 1",
      "Gerai Alfamart / Indomaret Terdekat",
      "Kantor Pos Indonesia Cabang Utama"
    ],
    instructions: [
      "Catat atau tunjukkan kode pembayaran simulasi kepada kasir/teller.",
      "Sebutkan pembayaran layanan BayarKitaBersama.",
      "Simpan struk fisik atau bukti transaksi digital setelah selesai."
    ]
  }
];
