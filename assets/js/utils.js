/**
 * Fungsi Bantuan (Utilities), Validasi Input, dan Pengelolaan LocalStorage
 */

const STORAGE_KEYS = {
  transactions: "transactions",
  balance: "bayarkita_balance",
  paidBills: "bayarkita_paid_bills",
  paidSpp: "bayarkita_paid_spp"
};

function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(numeric);
}

function formatDateTime(dateInput) {
  const date = dateInput ? new Date(dateInput) : new Date();
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function generateTransactionId() {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BKB-${y}${m}${d}-${rand}`;
}

function generateVirtualAccount(bankPrefix, targetNumber) {
  const cleaned = String(targetNumber || "").replace(/\D/g, "");
  const suffix = cleaned.slice(-8).padStart(8, "0");
  return `${bankPrefix}${suffix}`;
}

function generateTellerCode() {
  const rand = Math.floor(10000000 + Math.random() * 90000000);
  return `TLR-${rand}`;
}

function formatTimer(secondsRemaining) {
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Validasi nomor pelanggan / referensi tagihan
 */
function validateBillInput(category, rawValue) {
  const value = String(rawValue || "").trim();
  if (!value) {
    return { valid: false, message: "Nomor pelanggan atau kode referensi tidak boleh kosong." };
  }

  if (category === "seminar") {
    if (!/^[A-Za-z0-9]{6,15}$/.test(value)) {
      return {
        valid: false,
        message: "Kode referensi Seminar/Event harus berupa huruf dan/atau angka (6–15 karakter)."
      };
    }
    return { valid: true, normalized: value.toUpperCase() };
  }

  if (!/^\d{8,12}$/.test(value)) {
    return {
      valid: false,
      message: "Nomor pelanggan harus berupa angka dengan panjang 8–12 digit."
    };
  }

  return { valid: true, normalized: value };
}

/**
 * Validasi NIM (12 digit angka)
 */
function validateNimInput(rawNim) {
  const value = String(rawNim || "").trim();
  if (!value) {
    return { valid: false, message: "NIM tidak boleh kosong." };
  }
  if (!/^\d{12}$/.test(value)) {
    return { valid: false, message: "Format NIM tidak sesuai. NIM harus terdiri dari 12 digit angka." };
  }
  return { valid: true, normalized: value };
}

/**
 * Validasi nomor HP (10-13 digit, diawali 08, sesuai prefix provider)
 */
function validatePhoneInput(rawPhone, providerObj) {
  const value = String(rawPhone || "").trim();
  if (!value) {
    return { valid: false, message: "Nomor HP tidak boleh kosong." };
  }
  if (!/^\d+$/.test(value)) {
    return { valid: false, message: "Nomor HP hanya boleh berisi angka." };
  }
  if (!value.startsWith("08")) {
    return { valid: false, message: "Nomor HP harus diawali dengan angka 08." };
  }
  if (value.length < 10 || value.length > 13) {
    return { valid: false, message: "Panjang nomor HP harus 10–13 digit." };
  }
  if (providerObj) {
    const prefix = value.slice(0, 4);
    if (!providerObj.prefixes.includes(prefix)) {
      return {
        valid: false,
        message: `Prefix ${prefix} tidak sesuai dengan provider ${providerObj.name} (${providerObj.prefixes.slice(0, 4).join(", ")}, ...).`
      };
    }
  }
  return { valid: true, normalized: value };
}

/* ==========================================================================
   LocalStorage Helpers
   ========================================================================== */
function getSavedTransactions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.transactions)) || [];
  } catch (err) {
    return [];
  }
}

function saveTransactionItem(tx) {
  const list = getSavedTransactions();
  list.unshift(tx);
  localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(list));
  return list;
}

function clearSavedTransactions() {
  localStorage.removeItem(STORAGE_KEYS.transactions);
}

function getSavedBalance() {
  const raw = localStorage.getItem(STORAGE_KEYS.balance);
  if (raw === null) {
    localStorage.setItem(STORAGE_KEYS.balance, String(INITIAL_SIMULATION_BALANCE));
    return INITIAL_SIMULATION_BALANCE;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : INITIAL_SIMULATION_BALANCE;
}

function saveBalance(newBalance) {
  localStorage.setItem(STORAGE_KEYS.balance, String(newBalance));
}

function getPaidBillMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.paidBills)) || {};
  } catch (err) {
    return {};
  }
}

function markBillAsPaid(category, customerId) {
  const map = getPaidBillMap();
  map[`${category}:${customerId}`] = true;
  localStorage.setItem(STORAGE_KEYS.paidBills, JSON.stringify(map));
}

function getPaidSppMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.paidSpp)) || {};
  } catch (err) {
    return {};
  }
}

function markSppCodesAsPaid(nim, codes) {
  const map = getPaidSppMap();
  codes.forEach((code) => {
    map[`${nim}:${code}`] = true;
  });
  localStorage.setItem(STORAGE_KEYS.paidSpp, JSON.stringify(map));
}

function resetSimulationState() {
  localStorage.setItem(STORAGE_KEYS.balance, String(INITIAL_SIMULATION_BALANCE));
  localStorage.removeItem(STORAGE_KEYS.paidBills);
  localStorage.removeItem(STORAGE_KEYS.paidSpp);
}
