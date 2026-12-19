/**
 * Logika Utama Aplikasi SPA BayarKitaBersama
 */

(function () {
  "use strict";

  const state = {
    activeSection: "dashboard",
    balance: getSavedBalance(),

    // State Bayar Tagihan
    billCategory: "pln",
    currentBill: null,

    // State SPP
    currentNim: null,
    selectedSppCodes: [],

    // State Pulsa & Paket Data
    selectedProviderId: PROVIDERS[0].id,
    activeProductTab: "pulsa",
    selectedProduct: null, // { id, label, price, isCustom }

    // State Metode Pembayaran per context
    paymentSelections: {
      bills: { method: "", bankId: "bca", vaNumber: "", tellerCode: "", qrisSeconds: 300 },
      spp: { method: "", bankId: "bca", vaNumber: "", tellerCode: "", qrisSeconds: 300 },
      pulsa: { method: "", bankId: "bca", vaNumber: "", tellerCode: "", qrisSeconds: 300 }
    },

    qrisIntervals: {},
    confirmCallback: null
  };

  /* ========================================================================
     Helpers DOM & Notifikasi
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  function showToast(message, type = "info") {
    const container = $("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : ""}`;
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button type="button" class="toast-close" aria-label="Tutup notifikasi">&times;</button>
    `;
    toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 4000);
  }

  function showFieldError(inputEl, errorEl, message) {
    if (inputEl) inputEl.classList.add("is-invalid");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  }

  function clearFieldError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove("is-invalid");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  }

  function updateBalanceUI() {
    const formatted = formatRupiah(state.balance);
    $("navBalance").textContent = formatted;
    $("dashboardBalance").textContent = formatted;
    if ($("sidebarBalance")) {
      $("sidebarBalance").textContent = formatted;
    }
  }

  /* ========================================================================
     Navigasi SPA & Mobile Sidebar
     ======================================================================== */
  function openSidebar() {
    const sidebar = $("mobileSidebar");
    const backdrop = $("sidebarBackdrop");
    const toggleBtn = $("btnOpenSidebar");
    if (!sidebar || !backdrop) return;

    sidebar.classList.add("open");
    sidebar.setAttribute("aria-hidden", "false");
    backdrop.classList.remove("hidden");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("sidebar-open");
  }

  function closeSidebar() {
    const sidebar = $("mobileSidebar");
    const backdrop = $("sidebarBackdrop");
    const toggleBtn = $("btnOpenSidebar");
    if (!sidebar || !backdrop) return;

    sidebar.classList.remove("open");
    sidebar.setAttribute("aria-hidden", "true");
    backdrop.classList.add("hidden");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("sidebar-open");
  }

  function navigateTo(sectionName) {
    const targetSection = $(`section-${sectionName}`);
    if (!targetSection) return;

    state.activeSection = sectionName;

    document.querySelectorAll(".app-section").forEach((sec) => sec.classList.remove("active"));
    targetSection.classList.add("active");

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-link") || btn.classList.contains("sidebar-link")) {
        btn.classList.toggle("active", btn.dataset.nav === sectionName);
      }
    });

    closeSidebar();

    if (sectionName === "dashboard") {
      renderRecentTransactions();
    } else if (sectionName === "history") {
      renderHistory();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     Komponen Metode Pembayaran (Virtual Account, QRIS, Teller/Kasir)
     ======================================================================== */
  function stopQrisTimer(contextKey) {
    if (state.qrisIntervals[contextKey]) {
      clearInterval(state.qrisIntervals[contextKey]);
      delete state.qrisIntervals[contextKey];
    }
  }

  function startQrisTimer(contextKey) {
    stopQrisTimer(contextKey);
    const sel = state.paymentSelections[contextKey];
    sel.qrisSeconds = 300; // 5 menit

    state.qrisIntervals[contextKey] = setInterval(() => {
      sel.qrisSeconds -= 1;
      const timerEl = document.querySelector(`[data-qris-timer="${contextKey}"]`);
      if (timerEl) {
        if (sel.qrisSeconds <= 0) {
          timerEl.textContent = "Waktu QR habis (00:00) — pilih ulang QRIS untuk reset";
          stopQrisTimer(contextKey);
        } else {
          timerEl.textContent = `Batas waktu bayar: ${formatTimer(sel.qrisSeconds)}`;
        }
      }
    }, 1000);
  }

  function getContextTargetNumber(contextKey) {
    if (contextKey === "bills") return state.currentBill ? state.currentBill.number : "00000000";
    if (contextKey === "spp") return state.currentNim || "00000000";
    return $("phoneInput").value.trim() || "08000000";
  }

  function renderPaymentSelector(containerId, contextKey, errorElementId) {
    const container = $(containerId);
    const sel = state.paymentSelections[contextKey];
    const targetNum = getContextTargetNumber(contextKey);

    if (sel.method === "va") {
      const bank = PAYMENT_METHODS[0].banks.find((b) => b.id === sel.bankId) || PAYMENT_METHODS[0].banks[0];
      sel.vaNumber = generateVirtualAccount(bank.prefix, targetNum);
    } else if (sel.method === "teller" && !sel.tellerCode) {
      sel.tellerCode = generateTellerCode();
    }

    const optionsHtml = PAYMENT_METHODS.map((pm) => {
      const checked = sel.method === pm.id ? "checked" : "";
      const activeClass = sel.method === pm.id ? "active" : "";
      return `
        <label class="payment-option ${activeClass}">
          <input type="radio" name="payment-${contextKey}" value="${pm.id}" ${checked} />
          <div>
            <div class="payment-option-title">${escapeHtml(pm.name)}</div>
            <div class="payment-option-desc">${escapeHtml(pm.desc)}</div>
          </div>
        </label>
      `;
    }).join("");

    let instructionHtml = "";
    if (sel.method === "va") {
      const vaMethod = PAYMENT_METHODS[0];
      const bankOptions = vaMethod.banks
        .map((b) => `<option value="${b.id}" ${b.id === sel.bankId ? "selected" : ""}>${escapeHtml(b.name)}</option>`)
        .join("");
      instructionHtml = `
        <div class="payment-instruction-box">
          <h4>Instruksi Virtual Account Simulasi</h4>
          <div class="form-group" style="margin-bottom: 8px;">
            <label class="form-label" for="vaBank-${contextKey}" style="font-size: 0.82rem;">Pilih Bank</label>
            <select id="vaBank-${contextKey}" class="form-control" style="padding: 8px 10px; font-size: 0.88rem;">
              ${bankOptions}
            </select>
          </div>
          <div class="va-number-box tabular-nums">
            <span>${escapeHtml(sel.vaNumber)}</span>
            <span class="badge badge-neutral">VA Simulasi</span>
          </div>
          <ol class="instruction-steps">
            ${vaMethod.instructions.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
      `;
    } else if (sel.method === "qris") {
      const qrisMethod = PAYMENT_METHODS[1];
      instructionHtml = `
        <div class="payment-instruction-box">
          <h4>Pembayaran QRIS Simulasi</h4>
          <div class="qris-box">
            <svg width="132" height="132" viewBox="0 0 100 100" aria-label="Kode QRIS Simulasi" style="border: 1px solid var(--border); border-radius: 8px; padding: 6px; background: #fff;">
              <rect x="6" y="6" width="24" height="24" fill="#0f172a" />
              <rect x="10" y="10" width="16" height="16" fill="#fff" />
              <rect x="14" y="14" width="8" height="8" fill="#0d9488" />
              <rect x="70" y="6" width="24" height="24" fill="#0f172a" />
              <rect x="74" y="10" width="16" height="16" fill="#fff" />
              <rect x="78" y="14" width="8" height="8" fill="#0d9488" />
              <rect x="6" y="70" width="24" height="24" fill="#0f172a" />
              <rect x="10" y="74" width="16" height="16" fill="#fff" />
              <rect x="14" y="78" width="8" height="8" fill="#0d9488" />
              <rect x="38" y="10" width="8" height="8" fill="#0f172a" />
              <rect x="52" y="10" width="8" height="8" fill="#0f172a" />
              <rect x="38" y="24" width="22" height="8" fill="#0f172a" />
              <rect x="10" y="38" width="12" height="8" fill="#0f172a" />
              <rect x="30" y="38" width="16" height="16" fill="#0d9488" />
              <rect x="52" y="38" width="12" height="8" fill="#0f172a" />
              <rect x="70" y="38" width="20" height="12" fill="#0f172a" />
              <rect x="10" y="54" width="14" height="8" fill="#0f172a" />
              <rect x="44" y="60" width="16" height="10" fill="#0f172a" />
              <rect x="68" y="58" width="10" height="16" fill="#0f172a" />
              <rect x="84" y="64" width="10" height="10" fill="#0f172a" />
              <rect x="38" y="76" width="14" height="14" fill="#0f172a" />
              <rect x="58" y="78" width="12" height="12" fill="#0d9488" />
              <rect x="76" y="80" width="18" height="12" fill="#0f172a" />
            </svg>
            <div class="qris-timer tabular-nums" data-qris-timer="${contextKey}">
              Batas waktu bayar: ${formatTimer(sel.qrisSeconds)}
            </div>
            <div style="font-size: 0.78rem; color: var(--text-muted);">NMID Simulasi: ID1020304050607 • BayarKitaBersama</div>
          </div>
          <ol class="instruction-steps">
            ${qrisMethod.instructions.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
      `;
    } else if (sel.method === "teller") {
      const tellerMethod = PAYMENT_METHODS[2];
      instructionHtml = `
        <div class="payment-instruction-box">
          <h4>Pembayaran Teller / Kasir Simulasi</h4>
          <div class="teller-code-box tabular-nums">
            <span>${escapeHtml(sel.tellerCode)}</span>
            <span class="badge badge-neutral">Kode Bayar</span>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-primary); margin-bottom: 6px;">
            <strong>Lokasi Kasir Simulasi:</strong> ${tellerMethod.locations.map(escapeHtml).join(" / ")}
          </div>
          <ol class="instruction-steps">
            ${tellerMethod.instructions.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
      `;
    }

    container.innerHTML = `<div class="payment-methods">${optionsHtml}</div>${instructionHtml}`;

    container.querySelectorAll(`input[name="payment-${contextKey}"]`).forEach((radio) => {
      radio.addEventListener("change", (e) => {
        sel.method = e.target.value;
        clearFieldError(null, $(errorElementId));

        if (sel.method === "qris") {
          startQrisTimer(contextKey);
        } else {
          stopQrisTimer(contextKey);
        }
        if (sel.method === "teller") {
          sel.tellerCode = generateTellerCode();
        }
        renderPaymentSelector(containerId, contextKey, errorElementId);
      });
    });

    const bankSelect = $(`vaBank-${contextKey}`);
    if (bankSelect) {
      bankSelect.addEventListener("change", (e) => {
        sel.bankId = e.target.value;
        renderPaymentSelector(containerId, contextKey, errorElementId);
      });
    }
  }

  function getSelectedPaymentMeta(contextKey) {
    const sel = state.paymentSelections[contextKey];
    if (!sel.method) return null;

    if (sel.method === "va") {
      const bank = PAYMENT_METHODS[0].banks.find((b) => b.id === sel.bankId) || PAYMENT_METHODS[0].banks[0];
      return {
        id: "va",
        label: `Virtual Account (${bank.name.replace(" Virtual Account", "")})`,
        referenceCode: sel.vaNumber
      };
    }
    if (sel.method === "qris") {
      return {
        id: "qris",
        label: "QRIS",
        referenceCode: "QRIS-ID1020304050607"
      };
    }
    return {
      id: "teller",
      label: "Teller / Kasir",
      referenceCode: sel.tellerCode || generateTellerCode()
    };
  }

  /* ========================================================================
     1. BAYAR TAGIHAN MULTI-LAYANAN
     ======================================================================== */
  function renderBillSamples() {
    const cat = state.billCategory;
    const records = BILL_DATA[cat] || {};
    const paidMap = getPaidBillMap();
    const entries = Object.entries(records);

    const chipsHtml = entries
      .map(([num, item]) => {
        const isPaid = item.status === "paid" || paidMap[`${cat}:${num}`];
        return `<button type="button" class="chip-btn" data-sample-bill="${escapeHtml(num)}">${escapeHtml(num)}${isPaid ? " (Lunas)" : ""}</button>`;
      })
      .join("");

    $("billSampleChips").innerHTML = `<span class="sample-label">Contoh data uji:</span>${chipsHtml}`;

    $("billSampleChips").querySelectorAll("[data-sample-bill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("billNumberInput").value = btn.dataset.sampleBill;
        clearFieldError($("billNumberInput"), $("billErrorText"));
      });
    });
  }

  function switchBillCategory(cat) {
    state.billCategory = cat;
    state.currentBill = null;
    const cfg = BILL_CATEGORIES[cat];

    document.querySelectorAll("[data-bill-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.billCat === cat);
    });

    $("billNumberInput").value = "";
    $("billNumberInput").placeholder = cfg.placeholder;
    $("billHelperText").textContent = cfg.helper;
    clearFieldError($("billNumberInput"), $("billErrorText"));
    clearFieldError(null, $("billPaymentError"));

    $("billEmptyPreview").classList.remove("hidden");
    $("billDetailWrapper").classList.add("hidden");
    renderBillSamples();
  }

  function handleBillLookup(e) {
    e.preventDefault();
    const inputEl = $("billNumberInput");
    const errorEl = $("billErrorText");
    clearFieldError(inputEl, errorEl);

    const check = validateBillInput(state.billCategory, inputEl.value);
    if (!check.valid) {
      showFieldError(inputEl, errorEl, check.message);
      $("billEmptyPreview").classList.remove("hidden");
      $("billDetailWrapper").classList.add("hidden");
      return;
    }

    const categoryData = BILL_DATA[state.billCategory] || {};
    const record = categoryData[check.normalized];

    if (!record) {
      showFieldError(inputEl, errorEl, "Data pelanggan atau kode referensi tidak ditemukan dalam data simulasi.");
      $("billEmptyPreview").classList.remove("hidden");
      $("billDetailWrapper").classList.add("hidden");
      return;
    }

    const paidMap = getPaidBillMap();
    const isPaid = record.status === "paid" || Boolean(paidMap[`${state.billCategory}:${check.normalized}`]);
    const total = Number(record.amount) + Number(record.fine || 0);

    state.currentBill = {
      category: state.billCategory,
      categoryLabel: BILL_CATEGORIES[state.billCategory].label,
      number: check.normalized,
      name: record.name,
      addressOrPeriod: record.addressOrPeriod,
      dueDate: record.dueDate,
      amount: record.amount,
      fine: record.fine || 0,
      total,
      isPaid
    };

    $("billResCategory").textContent = state.currentBill.categoryLabel;
    $("billResNumber").textContent = state.currentBill.number;
    $("billResName").textContent = state.currentBill.name;
    $("billResPeriod").textContent = state.currentBill.addressOrPeriod;
    $("billResDueDate").textContent = state.currentBill.dueDate;
    $("billResBase").textContent = formatRupiah(state.currentBill.amount);
    $("billResFine").textContent = state.currentBill.fine > 0 ? formatRupiah(state.currentBill.fine) : "Rp0";
    $("billResTotal").textContent = formatRupiah(state.currentBill.total);

    if (isPaid) {
      $("billResStatus").innerHTML = `<span class="badge badge-success">Lunas</span>`;
      $("billPaidAlert").classList.remove("hidden");
      $("billPaymentSection").classList.add("hidden");
      $("btnPayBill").disabled = true;
    } else {
      $("billResStatus").innerHTML = `<span class="badge badge-warning">Belum Lunas</span>`;
      $("billPaidAlert").classList.add("hidden");
      $("billPaymentSection").classList.remove("hidden");
      $("btnPayBill").disabled = false;
      renderPaymentSelector("billPaymentContainer", "bills", "billPaymentError");
    }

    $("billEmptyPreview").classList.add("hidden");
    $("billDetailWrapper").classList.remove("hidden");
  }

  function handlePayBill() {
    if (!state.currentBill) return;

    if (state.currentBill.isPaid) {
      showToast("Tagihan sudah berstatus lunas dan tidak dapat dibayar kembali.", "error");
      return;
    }

    const paymentMeta = getSelectedPaymentMeta("bills");
    if (!paymentMeta) {
      showFieldError(null, $("billPaymentError"), "Silakan pilih metode pembayaran terlebih dahulu.");
      showToast("Pilih metode pembayaran sebelum melanjutkan.", "error");
      return;
    }

    openConfirmModal({
      title: "Konfirmasi Pembayaran Tagihan",
      rows: [
        { label: "Layanan", value: state.currentBill.categoryLabel },
        { label: "No. Pelanggan", value: state.currentBill.number },
        { label: "Nama Pelanggan", value: state.currentBill.name },
        { label: "Metode Pembayaran", value: paymentMeta.label },
        { label: "Total Pembayaran", value: formatRupiah(state.currentBill.total), isTotal: true }
      ],
      onConfirm: () => {
        executeSimulatedTransaction(
          {
            service: `Tagihan ${state.currentBill.categoryLabel}`,
            targetNumber: state.currentBill.number,
            customerName: state.currentBill.name,
            description: state.currentBill.addressOrPeriod,
            amount: state.currentBill.total,
            paymentMethod: paymentMeta.label,
            paymentCode: paymentMeta.referenceCode
          },
          () => {
            markBillAsPaid(state.currentBill.category, state.currentBill.number);
            state.currentBill.isPaid = true;
            $("billResStatus").innerHTML = `<span class="badge badge-success">Lunas</span>`;
            $("billPaidAlert").classList.remove("hidden");
            $("billPaymentSection").classList.add("hidden");
            $("btnPayBill").disabled = true;
            renderBillSamples();
            stopQrisTimer("bills");
          }
        );
      }
    });
  }

  /* ========================================================================
     2. BIAYA KULIAH / SPP
     ======================================================================== */
  function renderSppSamples() {
    const chips = Object.keys(SPP_DATA)
      .map((nim) => `<button type="button" class="chip-btn" data-sample-nim="${nim}">${nim}</button>`)
      .join("");
    $("sppSampleChips").innerHTML = `<span class="sample-label">Contoh NIM uji:</span>${chips}`;
    $("sppSampleChips").querySelectorAll("[data-sample-nim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("sppNimInput").value = btn.dataset.sampleNim;
        clearFieldError($("sppNimInput"), $("sppNimError"));
      });
    });
  }

  function handleSppNimLookup(e) {
    e.preventDefault();
    const inputEl = $("sppNimInput");
    const errorEl = $("sppNimError");
    clearFieldError(inputEl, errorEl);

    const check = validateNimInput(inputEl.value);
    if (!check.valid) {
      showFieldError(inputEl, errorEl, check.message);
      $("sppResultsWrapper").classList.add("hidden");
      resetSppSummary();
      return;
    }

    const student = SPP_DATA[check.normalized];
    if (!student) {
      showFieldError(inputEl, errorEl, "NIM tidak ditemukan pada data simulasi mahasiswa.");
      $("sppResultsWrapper").classList.add("hidden");
      resetSppSummary();
      return;
    }

    state.currentNim = check.normalized;
    state.selectedSppCodes = [];
    renderSppInstallments();
    updateSppSummary();
  }

  function renderSppInstallments() {
    const student = SPP_DATA[state.currentNim];
    if (!student) return;

    const paidMap = getPaidSppMap();
    $("sppStudentName").textContent = `${student.studentName} (${state.currentNim})`;
    $("sppStudentMeta").textContent = student.faculty;

    const html = student.installments
      .map((item) => {
        const isPaid = item.status === "paid" || Boolean(paidMap[`${state.currentNim}:${item.code}`]);
        const isChecked = state.selectedSppCodes.includes(item.code);
        return `
          <label class="spp-item ${isPaid ? "is-paid" : ""} ${isChecked ? "selected" : ""}">
            <div class="spp-item-left">
              <input
                type="checkbox"
                class="spp-checkbox"
                value="${escapeHtml(item.code)}"
                ${isPaid ? "disabled" : ""}
                ${isChecked ? "checked" : ""}
              />
              <div>
                <div class="spp-item-title">${item.id}. ${escapeHtml(item.desc)}</div>
                <div class="spp-item-meta">${escapeHtml(item.code)} • ${escapeHtml(item.type)} • ${escapeHtml(item.semester)}</div>
              </div>
            </div>
            <div class="spp-item-right">
              <span class="spp-amount tabular-nums">${formatRupiah(item.amount)}</span>
              <span class="badge ${isPaid ? "badge-success" : "badge-warning"}">${isPaid ? "Lunas" : "Belum Lunas"}</span>
            </div>
          </label>
        `;
      })
      .join("");

    $("sppInstallmentList").innerHTML = html;
    $("sppResultsWrapper").classList.remove("hidden");

    $("sppInstallmentList").querySelectorAll(".spp-checkbox").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const code = e.target.value;
        if (e.target.checked) {
          if (!state.selectedSppCodes.includes(code)) state.selectedSppCodes.push(code);
        } else {
          state.selectedSppCodes = state.selectedSppCodes.filter((c) => c !== code);
        }
        e.target.closest(".spp-item").classList.toggle("selected", e.target.checked);
        updateSppSummary();
      });
    });
  }

  function resetSppSummary() {
    state.currentNim = null;
    state.selectedSppCodes = [];
    $("sppEmptySummary").classList.remove("hidden");
    $("sppSummaryWrapper").classList.add("hidden");
  }

  function updateSppSummary() {
    if (!state.currentNim) {
      resetSppSummary();
      return;
    }

    const student = SPP_DATA[state.currentNim];
    const selectedItems = student.installments.filter((i) => state.selectedSppCodes.includes(i.code));
    const total = selectedItems.reduce((sum, i) => sum + i.amount, 0);

    $("sppEmptySummary").classList.add("hidden");
    $("sppSummaryWrapper").classList.remove("hidden");

    $("sppSumNim").textContent = state.currentNim;
    $("sppSumCount").textContent = `${selectedItems.length} item`;
    $("sppSumItems").textContent = selectedItems.length ? selectedItems.map((i) => i.code).join(", ") : "Belum ada item dipilih";
    $("sppTotalAmount").textContent = formatRupiah(total);

    if (!$("sppPaymentContainer").innerHTML.trim()) {
      renderPaymentSelector("sppPaymentContainer", "spp", "sppPaymentError");
    }
  }

  function handlePaySpp() {
    if (!state.currentNim) return;

    const student = SPP_DATA[state.currentNim];
    const paidMap = getPaidSppMap();
    const selectedItems = student.installments.filter(
      (i) => state.selectedSppCodes.includes(i.code) && i.status !== "paid" && !paidMap[`${state.currentNim}:${i.code}`]
    );

    if (selectedItems.length === 0) {
      showToast("Pilih minimal satu cicilan SPP yang belum lunas.", "error");
      return;
    }

    const paymentMeta = getSelectedPaymentMeta("spp");
    if (!paymentMeta) {
      showFieldError(null, $("sppPaymentError"), "Silakan pilih metode pembayaran terlebih dahulu.");
      showToast("Pilih metode pembayaran sebelum melanjutkan.", "error");
      return;
    }

    const total = selectedItems.reduce((sum, i) => sum + i.amount, 0);
    const codes = selectedItems.map((i) => i.code);

    openConfirmModal({
      title: "Konfirmasi Pembayaran Biaya Kuliah",
      rows: [
        { label: "Mahasiswa", value: `${student.studentName} (${state.currentNim})` },
        { label: "Item Dipilih", value: `${selectedItems.length} item (${codes.join(", ")})` },
        { label: "Metode Pembayaran", value: paymentMeta.label },
        { label: "Total Pembayaran", value: formatRupiah(total), isTotal: true }
      ],
      onConfirm: () => {
        executeSimulatedTransaction(
          {
            service: "Biaya Kuliah / SPP",
            targetNumber: state.currentNim,
            customerName: student.studentName,
            description: selectedItems.map((i) => `${i.code} (${i.desc})`).join("; "),
            amount: total,
            paymentMethod: paymentMeta.label,
            paymentCode: paymentMeta.referenceCode
          },
          () => {
            markSppCodesAsPaid(state.currentNim, codes);
            state.selectedSppCodes = [];
            renderSppInstallments();
            updateSppSummary();
            stopQrisTimer("spp");
          }
        );
      }
    });
  }

  function handleSppCodeSearch(e) {
    e.preventDefault();
    const inputEl = $("sppCodeInput");
    const errorEl = $("sppCodeError");
    clearFieldError(inputEl, errorEl);

    const query = inputEl.value.trim().toUpperCase();
    if (!query) {
      showFieldError(inputEl, errorEl, "Kode tagihan tidak boleh kosong.");
      $("sppCodeResult").classList.add("hidden");
      return;
    }

    const paidMap = getPaidSppMap();
    let found = null;

    Object.entries(SPP_DATA).some(([nim, student]) => {
      const match = student.installments.find((item) => item.code.toUpperCase() === query);
      if (match) {
        found = { nim, studentName: student.studentName, item: match };
        return true;
      }
      return false;
    });

    if (!found) {
      showFieldError(inputEl, errorEl, `Kode tagihan "${query}" tidak ditemukan.`);
      $("sppCodeResult").classList.add("hidden");
      return;
    }

    const isPaid = found.item.status === "paid" || Boolean(paidMap[`${found.nim}:${found.item.code}`]);
    $("sppSearchResCode").textContent = found.item.code;
    $("sppSearchResStudent").textContent = `${found.studentName} (${found.nim})`;
    $("sppSearchResType").textContent = `${found.item.type} — ${found.item.desc}`;
    $("sppSearchResSemester").textContent = found.item.semester;
    $("sppSearchResAmount").textContent = formatRupiah(found.item.amount);
    $("sppSearchResStatus").innerHTML = `<span class="badge ${isPaid ? "badge-success" : "badge-warning"}">${isPaid ? "Lunas" : "Belum Lunas"}</span>`;
    $("sppCodeResult").classList.remove("hidden");
  }

  /* ========================================================================
     3. ISI PULSA & PAKET DATA
     ======================================================================== */
  function getSelectedProvider() {
    return PROVIDERS.find((p) => p.id === state.selectedProviderId) || PROVIDERS[0];
  }

  function renderProviders() {
    const html = PROVIDERS.map((p) => {
      const activeClass = p.id === state.selectedProviderId ? "active" : "";
      return `
        <button type="button" class="provider-card ${activeClass}" data-provider-id="${p.id}">
          <span class="provider-dot" style="background-color: ${p.color};"></span>
          <span class="provider-name">${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join("");

    $("providerGrid").innerHTML = html;
    $("providerGrid").querySelectorAll("[data-provider-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedProviderId = btn.dataset.providerId;
        renderProviders();
        const provider = getSelectedProvider();
        $("phoneHelper").textContent = `Prefix ${provider.name}: ${provider.prefixes.join(", ")}`;
        updatePulsaSummary();
        if ($("phoneInput").value.trim()) {
          validatePhoneLive();
        }
      });
    });

    const currentProvider = getSelectedProvider();
    $("phoneHelper").textContent = `Prefix ${currentProvider.name}: ${currentProvider.prefixes.join(", ")}`;
  }

  function renderPulsaAndDataProducts() {
    const pulsaHtml = [
      ...PULSA_PRODUCTS.map((item) => {
        const active = state.selectedProduct && state.selectedProduct.id === item.id ? "active" : "";
        return `
          <button type="button" class="product-card ${active}" data-product-id="${item.id}" data-product-kind="pulsa">
            <span class="product-title">${escapeHtml(item.label)}</span>
            <span class="product-desc">${escapeHtml(item.desc)}</span>
            <span class="product-price tabular-nums">${formatRupiah(item.price)}</span>
          </button>
        `;
      }),
      `<button type="button" class="product-card ${state.selectedProduct && state.selectedProduct.isCustom ? "active" : ""}" data-product-id="pulsa-custom" data-product-kind="custom">
        <span class="product-title">Nominal Khusus</span>
        <span class="product-desc">Isi nominal sesuai kebutuhan</span>
        <span class="product-price">Rp5.000 – Rp1 Jt</span>
      </button>`
    ].join("");

    $("pulsaProductGrid").innerHTML = pulsaHtml;

    const dataHtml = DATA_PACKAGES.map((item) => {
      const active = state.selectedProduct && state.selectedProduct.id === item.id ? "active" : "";
      return `
        <button type="button" class="product-card ${active}" data-product-id="${item.id}" data-product-kind="data">
          <span class="product-title">${escapeHtml(item.label)}</span>
          <span class="product-desc">${escapeHtml(item.desc)}</span>
          <span class="product-price tabular-nums">${formatRupiah(item.price)}</span>
        </button>
      `;
    }).join("");

    $("dataProductGrid").innerHTML = dataHtml;

    document.querySelectorAll("[data-product-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.productId;
        const kind = btn.dataset.productKind;
        clearFieldError($("customPulsaInput"), $("customPulsaError"));

        if (kind === "custom") {
          $("customPulsaWrapper").classList.remove("hidden");
          const val = Number($("customPulsaInput").value);
          state.selectedProduct = {
            id: "pulsa-custom",
            label: val >= 5000 ? `Pulsa Khusus ${formatRupiah(val)}` : "Pulsa Nominal Khusus",
            price: val >= 5000 ? val + 1500 : 0,
            isCustom: true
          };
        } else {
          $("customPulsaWrapper").classList.add("hidden");
          const list = kind === "pulsa" ? PULSA_PRODUCTS : DATA_PACKAGES;
          const found = list.find((p) => p.id === id);
          if (found) {
            state.selectedProduct = { ...found, isCustom: false };
          }
        }

        renderPulsaAndDataProducts();
        updatePulsaSummary();
      });
    });
  }

  function validatePhoneLive() {
    const provider = getSelectedProvider();
    const check = validatePhoneInput($("phoneInput").value, provider);
    if (!check.valid) {
      showFieldError($("phoneInput"), $("phoneError"), check.message);
      return false;
    }
    clearFieldError($("phoneInput"), $("phoneError"));
    return true;
  }

  function updatePulsaSummary() {
    const provider = getSelectedProvider();
    const phone = $("phoneInput").value.trim();
    $("pulsaSumProvider").textContent = provider.name;
    $("pulsaSumPhone").textContent = phone || "-";

    if (state.selectedProduct) {
      $("pulsaSumProduct").textContent = state.selectedProduct.label;
      $("pulsaSumPrice").textContent = state.selectedProduct.price > 0 ? formatRupiah(state.selectedProduct.price) : "Masukkan nominal";
    } else {
      $("pulsaSumProduct").textContent = "Belum dipilih";
      $("pulsaSumPrice").textContent = "Rp0";
    }
  }

  function handlePayPulsa() {
    const phoneCheck = validatePhoneInput($("phoneInput").value, getSelectedProvider());
    if (!phoneCheck.valid) {
      showFieldError($("phoneInput"), $("phoneError"), phoneCheck.message);
      showToast(phoneCheck.message, "error");
      return;
    }
    clearFieldError($("phoneInput"), $("phoneError"));

    if (!state.selectedProduct) {
      showToast("Silakan pilih nominal pulsa atau paket data terlebih dahulu.", "error");
      return;
    }

    if (state.selectedProduct.isCustom) {
      const customVal = Number($("customPulsaInput").value);
      if (!Number.isFinite(customVal) || customVal < 5000 || customVal > 1000000 || customVal % 1000 !== 0) {
        showFieldError(
          $("customPulsaInput"),
          $("customPulsaError"),
          "Nominal khusus harus antara Rp5.000 – Rp1.000.000 (kelipatan Rp1.000)."
        );
        showToast("Periksa kembali nominal khusus yang dimasukkan.", "error");
        return;
      }
      state.selectedProduct.label = `Pulsa Khusus ${formatRupiah(customVal)}`;
      state.selectedProduct.price = customVal + 1500;
      updatePulsaSummary();
    }

    const paymentMeta = getSelectedPaymentMeta("pulsa");
    if (!paymentMeta) {
      showFieldError(null, $("pulsaPaymentError"), "Silakan pilih metode pembayaran terlebih dahulu.");
      showToast("Pilih metode pembayaran sebelum melanjutkan.", "error");
      return;
    }

    const provider = getSelectedProvider();
    openConfirmModal({
      title: "Konfirmasi Pembelian Pulsa / Paket Data",
      rows: [
        { label: "Provider", value: provider.name },
        { label: "Nomor HP Tujuan", value: phoneCheck.normalized },
        { label: "Produk", value: state.selectedProduct.label },
        { label: "Metode Pembayaran", value: paymentMeta.label },
        { label: "Total Harga", value: formatRupiah(state.selectedProduct.price), isTotal: true }
      ],
      onConfirm: () => {
        executeSimulatedTransaction(
          {
            service: state.activeProductTab === "data" ? "Paket Data" : "Isi Pulsa",
            targetNumber: phoneCheck.normalized,
            customerName: provider.name,
            description: `${provider.name} — ${state.selectedProduct.label}`,
            amount: state.selectedProduct.price,
            paymentMethod: paymentMeta.label,
            paymentCode: paymentMeta.referenceCode
          },
          () => {
            stopQrisTimer("pulsa");
          }
        );
      }
    });
  }

  /* ========================================================================
     4. EKSEKUSI TRANSAKSI SIMULASI, LOADING & BUKTI PEMBAYARAN
     ======================================================================== */
  function openConfirmModal({ title, rows, confirmText = "Ya, Bayar Sekarang", danger = false, onConfirm }) {
    $("confirmModalTitle").textContent = title;
    const rowsHtml = rows
      .map(
        (r) => `
      <div class="detail-row ${r.isTotal ? "detail-total" : ""}">
        <span class="detail-label">${escapeHtml(r.label)}</span>
        <span class="detail-value">${escapeHtml(r.value)}</span>
      </div>
    `
      )
      .join("");
    $("confirmModalBody").innerHTML = `<div class="detail-list" style="margin: 0;">${rowsHtml}</div>`;

    const acceptBtn = $("btnAcceptConfirm");
    acceptBtn.textContent = confirmText;
    acceptBtn.className = danger ? "btn btn-danger-outline" : "btn btn-primary";
    state.confirmCallback = onConfirm;

    $("confirmModal").classList.remove("hidden");
  }

  function closeConfirmModal() {
    $("confirmModal").classList.add("hidden");
    state.confirmCallback = null;
  }

  function executeSimulatedTransaction(txInput, afterSuccess) {
    if (txInput.amount > state.balance) {
      showToast("Saldo simulasi tidak mencukupi. Gunakan tombol Reset Simulasi di Beranda.", "error");
      return;
    }

    $("loadingOverlay").classList.remove("hidden");

    setTimeout(() => {
      $("loadingOverlay").classList.add("hidden");

      const tx = {
        id: generateTransactionId(),
        date: new Date().toISOString(),
        service: txInput.service,
        targetNumber: txInput.targetNumber,
        customerName: txInput.customerName || "-",
        description: txInput.description || "-",
        amount: txInput.amount,
        paymentMethod: txInput.paymentMethod,
        paymentCode: txInput.paymentCode,
        status: "Berhasil"
      };

      state.balance -= tx.amount;
      saveBalance(state.balance);
      updateBalanceUI();

      saveTransactionItem(tx);
      if (typeof afterSuccess === "function") afterSuccess(tx);

      renderHistory();
      renderRecentTransactions();
      showToast(`Transaksi ${tx.id} berhasil disimulasikan!`, "success");
      openReceiptModal(tx);
    }, 850);
  }

  function openReceiptModal(tx) {
    $("receiptModalBody").innerHTML = `
      <div class="receipt-header">
        <div class="receipt-check" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div style="font-weight: 800; font-size: 1.05rem;">Transaksi Simulasi Berhasil</div>
        <div style="font-size: 0.82rem; color: var(--text-muted);">${escapeHtml(formatDateTime(tx.date))}</div>
      </div>
      <div class="detail-list" style="margin: 0;">
        <div class="detail-row">
          <span class="detail-label">ID Transaksi</span>
          <span class="detail-value tabular-nums">${escapeHtml(tx.id)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Jenis Layanan</span>
          <span class="detail-value">${escapeHtml(tx.service)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Nomor Tujuan / ID</span>
          <span class="detail-value tabular-nums">${escapeHtml(tx.targetNumber)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Nama / Provider</span>
          <span class="detail-value">${escapeHtml(tx.customerName)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Keterangan</span>
          <span class="detail-value" style="max-width: 60%;">${escapeHtml(tx.description)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Metode Pembayaran</span>
          <span class="detail-value">${escapeHtml(tx.paymentMethod)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Kode Bayar / Referensi</span>
          <span class="detail-value tabular-nums">${escapeHtml(tx.paymentCode || "-")}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value"><span class="badge badge-success">${escapeHtml(tx.status)}</span></span>
        </div>
        <div class="detail-row detail-total">
          <span class="detail-label">Total Dibayar</span>
          <span class="detail-value tabular-nums">${escapeHtml(formatRupiah(tx.amount))}</span>
        </div>
      </div>
    `;
    $("receiptModal").classList.remove("hidden");
  }

  function closeReceiptModal() {
    $("receiptModal").classList.add("hidden");
  }

  /* ========================================================================
     5. RIWAYAT TRANSAKSI & DASHBOARD TERBARU
     ======================================================================== */
  function renderRecentTransactions() {
    const container = $("recentTransactionsContainer");
    const list = getSavedTransactions().slice(0, 3);

    if (list.length === 0) {
      container.innerHTML = `<p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">Belum ada transaksi. Lakukan simulasi pembayaran untuk melihat aktivitas di sini.</p>`;
      return;
    }

    container.innerHTML = `
      <div class="detail-list" style="margin: 0;">
        ${list
          .map(
            (tx) => `
          <div class="detail-row">
            <div>
              <div style="font-weight: 600; font-size: 0.9rem;">${escapeHtml(tx.service)} • <span class="tabular-nums">${escapeHtml(tx.targetNumber)}</span></div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(tx.id)} • ${escapeHtml(formatDateTime(tx.date))} • ${escapeHtml(tx.paymentMethod)}</div>
            </div>
            <div style="text-align: right;">
              <div class="tabular-nums" style="font-weight: 700; color: var(--primary-hover);">${escapeHtml(formatRupiah(tx.amount))}</div>
              <span class="badge badge-success">${escapeHtml(tx.status)}</span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderHistory() {
    const transactions = getSavedTransactions();
    $("historyCount").textContent = `${transactions.length} Transaksi`;
    $("btnClearHistory").disabled = transactions.length === 0;

    if (transactions.length === 0) {
      $("historyEmptyState").classList.remove("hidden");
      $("historyTableWrapper").classList.add("hidden");
      $("historyCardsList").classList.add("hidden");
      return;
    }

    $("historyEmptyState").classList.add("hidden");
    $("historyTableWrapper").classList.remove("hidden");
    $("historyCardsList").classList.remove("hidden");

    $("historyTableBody").innerHTML = transactions
      .map(
        (tx) => `
      <tr>
        <td class="tabular-nums" style="font-weight: 600;">${escapeHtml(tx.id)}</td>
        <td>${escapeHtml(formatDateTime(tx.date))}</td>
        <td>${escapeHtml(tx.service)}</td>
        <td class="tabular-nums">${escapeHtml(tx.targetNumber)}</td>
        <td>${escapeHtml(tx.paymentMethod)}</td>
        <td class="tabular-nums" style="font-weight: 700;">${escapeHtml(formatRupiah(tx.amount))}</td>
        <td><span class="badge badge-success">${escapeHtml(tx.status)}</span></td>
        <td><button type="button" class="btn btn-secondary btn-sm" data-tx-detail="${escapeHtml(tx.id)}">Detail</button></td>
      </tr>
    `
      )
      .join("");

    $("historyCardsList").innerHTML = transactions
      .map(
        (tx) => `
      <div class="history-card-item">
        <div class="history-card-top">
          <span class="tabular-nums" style="font-weight: 700; font-size: 0.85rem;">${escapeHtml(tx.id)}</span>
          <span class="badge badge-success">${escapeHtml(tx.status)}</span>
        </div>
        <div style="font-weight: 600;">${escapeHtml(tx.service)}</div>
        <div style="font-size: 0.83rem; color: var(--text-secondary);">
          Tujuan: <span class="tabular-nums">${escapeHtml(tx.targetNumber)}</span> • ${escapeHtml(tx.paymentMethod)}
        </div>
        <div class="history-card-top" style="margin-top: 4px;">
          <span style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(formatDateTime(tx.date))}</span>
          <strong class="tabular-nums" style="color: var(--primary-hover);">${escapeHtml(formatRupiah(tx.amount))}</strong>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-tx-detail="${escapeHtml(tx.id)}">Lihat Detail Bukti</button>
      </div>
    `
      )
      .join("");

    document.querySelectorAll("[data-tx-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tx = transactions.find((t) => t.id === btn.dataset.txDetail);
        if (tx) openReceiptModal(tx);
      });
    });
  }

  function handleClearHistory() {
    const transactions = getSavedTransactions();
    if (transactions.length === 0) return;

    openConfirmModal({
      title: "Hapus Seluruh Riwayat Transaksi",
      confirmText: "Ya, Hapus Semua",
      danger: true,
      rows: [
        { label: "Jumlah Data", value: `${transactions.length} transaksi tersimpan` },
        { label: "Peringatan", value: "Data yang dihapus dari LocalStorage tidak dapat dikembalikan." }
      ],
      onConfirm: () => {
        clearSavedTransactions();
        renderHistory();
        renderRecentTransactions();
        showToast("Seluruh riwayat transaksi berhasil dihapus.", "success");
      }
    });
  }

  /* ========================================================================
     Inisialisasi Event Listeners
     ======================================================================== */
  function init() {
    updateBalanceUI();

    // Navigasi SPA
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    // Mobile Sidebar Drawer
    if ($("btnOpenSidebar")) {
      $("btnOpenSidebar").addEventListener("click", openSidebar);
    }
    if ($("btnCloseSidebar")) {
      $("btnCloseSidebar").addEventListener("click", closeSidebar);
    }
    if ($("sidebarBackdrop")) {
      $("sidebarBackdrop").addEventListener("click", closeSidebar);
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSidebar();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) closeSidebar();
    });

    // Reset Simulasi
    $("btnResetSimulation").addEventListener("click", () => {
      resetSimulationState();
      state.balance = getSavedBalance();
      updateBalanceUI();
      renderBillSamples();
      if (state.currentNim) renderSppInstallments();
      showToast("Saldo dan status tagihan simulasi dikembalikan ke kondisi awal.", "success");
    });

    // Bayar Tagihan
    document.querySelectorAll("[data-bill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => switchBillCategory(btn.dataset.billCat));
    });
    $("billLookupForm").addEventListener("submit", handleBillLookup);
    $("btnPayBill").addEventListener("click", handlePayBill);
    renderBillSamples();

    // SPP / Biaya Kuliah
    $("sppNimForm").addEventListener("submit", handleSppNimLookup);
    $("sppCodeForm").addEventListener("submit", handleSppCodeSearch);
    $("btnPaySpp").addEventListener("click", handlePaySpp);
    renderSppSamples();

    // Pulsa & Paket Data
    renderProviders();
    renderPulsaAndDataProducts();
    renderPaymentSelector("pulsaPaymentContainer", "pulsa", "pulsaPaymentError");
    updatePulsaSummary();

    $("phoneInput").addEventListener("input", () => {
      updatePulsaSummary();
      if ($("phoneInput").value.trim().length >= 4) {
        validatePhoneLive();
      } else {
        clearFieldError($("phoneInput"), $("phoneError"));
      }
    });

    $("btnFillSamplePhone").addEventListener("click", () => {
      const provider = getSelectedProvider();
      $("phoneInput").value = provider.sample;
      clearFieldError($("phoneInput"), $("phoneError"));
      updatePulsaSummary();
    });

    document.querySelectorAll("[data-product-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeProductTab = btn.dataset.productTab;
        document.querySelectorAll("[data-product-tab]").forEach((b) => {
          b.classList.toggle("active", b.dataset.productTab === state.activeProductTab);
        });

        const isPulsa = state.activeProductTab === "pulsa";
        $("pulsaProductGrid").classList.toggle("hidden", !isPulsa);
        $("dataProductGrid").classList.toggle("hidden", isPulsa);
        if (!isPulsa) {
          $("customPulsaWrapper").classList.add("hidden");
        } else if (state.selectedProduct && state.selectedProduct.isCustom) {
          $("customPulsaWrapper").classList.remove("hidden");
        }
      });
    });

    $("customPulsaInput").addEventListener("input", () => {
      clearFieldError($("customPulsaInput"), $("customPulsaError"));
      const val = Number($("customPulsaInput").value);
      if (state.selectedProduct && state.selectedProduct.isCustom) {
        state.selectedProduct.label = val >= 5000 ? `Pulsa Khusus ${formatRupiah(val)}` : "Pulsa Nominal Khusus";
        state.selectedProduct.price = val >= 5000 ? val + 1500 : 0;
        updatePulsaSummary();
      }
    });

    $("btnPayPulsa").addEventListener("click", handlePayPulsa);

    // Riwayat
    $("btnClearHistory").addEventListener("click", handleClearHistory);

    // Modal Konfirmasi
    $("btnCloseConfirmModal").addEventListener("click", closeConfirmModal);
    $("btnCancelConfirm").addEventListener("click", closeConfirmModal);
    $("btnAcceptConfirm").addEventListener("click", () => {
      const cb = state.confirmCallback;
      closeConfirmModal();
      if (typeof cb === "function") cb();
    });

    // Modal Bukti Pembayaran
    $("btnCloseReceiptModal").addEventListener("click", closeReceiptModal);
    $("btnReceiptDone").addEventListener("click", closeReceiptModal);
    $("btnReceiptGoHistory").addEventListener("click", () => {
      closeReceiptModal();
      navigateTo("history");
    });

    // Render awal Dashboard & Riwayat
    renderRecentTransactions();
    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
