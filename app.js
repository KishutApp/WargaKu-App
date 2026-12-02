const STORAGE_KEY = "WARGAKU_DATA_V1";
const SESSION_KEY = "WARGAKU_SESSION_V1";
const MAX_BG_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_ICON_BYTES = 1024 * 1024;
const DEFAULT_ROLES = ["Ketua RT", "Bendahara", "Warga"];

function isValidHex(hex) {
  return /^#[0-9a-fA-F]{6}$/.test(String(hex || "").trim());
}

function hexToRgb(hex) {
  const clean = isValidHex(hex) ? hex.trim().slice(1) : "38bdf8";
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function toPastelHex(hex, mixRatio = 0.55) {
  const { r, g, b } = hexToRgb(hex);
  const pr = Math.round(r + (255 - r) * mixRatio);
  const pg = Math.round(g + (255 - g) * mixRatio);
  const pb = Math.round(b + (255 - b) * mixRatio);
  return `#${pr.toString(16).padStart(2, "0")}${pg.toString(16).padStart(2, "0")}${pb.toString(16).padStart(2, "0")}`;
}

function simpleHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

const DEFAULT_DATA = {
  settings: {
    namaDesa: "Desa Mojayan",
    namaLingkungan: "RT 04 / RW 02 Perum Griya Asri",
    ketuaRt: "Bpk. Hendra Wijaya",
    alamat: "Kel. Mojayan, Kec. Klaten Tengah",
    iconText: "WK",
    iconPhoto: "",
    customColor1: "#38bdf8",
    customColor2: "#c084fc",
    customColor3: "#6ee7b7",
    backgroundPhoto: ""
  },
  roles: [...DEFAULT_ROLES],
  users: [
    { id: 1, nama: "Bpk. Hendra Wijaya", username: "ketuart", role: "Ketua RT", passwordHash: simpleHash("rt123456") },
    { id: 2, nama: "Siti Aminah", username: "bendahara", role: "Bendahara", passwordHash: simpleHash("kas123456") },
    { id: 3, nama: "Budi Santoso", username: "warga01", role: "Warga", passwordHash: simpleHash("warga123") }
  ],
  warga: [
    { id: 1, nik: "3310011205850001", nama: "Budi Santoso", kk: "3310011002100001", blok: "A-01", hp: "081234567801", status: "Tetap", keterangan: "Kepala Keluarga" },
    { id: 2, nik: "3310015408880002", nama: "Dewi Lestari", kk: "3310011002100001", blok: "A-01", hp: "081234567802", status: "Tetap", keterangan: "Istri" },
    { id: 3, nik: "3310012011920003", nama: "Rizky Pratama", kk: "3310011002100002", blok: "A-05", hp: "081234567803", status: "Kontrak", keterangan: "Kepala Keluarga" },
    { id: 4, nik: "3310010903780004", nama: "Hendra Wijaya", kk: "3310011002100003", blok: "B-02", hp: "081234567804", status: "Tetap", keterangan: "Kepala Keluarga" }
  ],
  pengurus: [
    { id: 1, nama: "Hendra Wijaya", jabatan: "Ketua RT", blok: "B-02", hp: "081234567804", periode: "2025 - 2028", status: "Aktif" },
    { id: 2, nama: "Siti Aminah", jabatan: "Bendahara", blok: "B-04", hp: "081234567805", periode: "2025 - 2028", status: "Aktif" },
    { id: 3, nama: "Agus Setiawan", jabatan: "Sekretaris", blok: "A-03", hp: "081234567806", periode: "2025 - 2028", status: "Aktif" },
    { id: 4, nama: "Darmanto", jabatan: "Seksi Keamanan", blok: "C-01", hp: "081234567807", periode: "2025 - 2028", status: "Aktif" }
  ],
  karangTaruna: [
    { id: 1, nama: "Naufal Hakim", posisi: "Ketua Karang Taruna", noWa: "081234567811", status: "Aktif" },
    { id: 2, nama: "Aulia Rahma", posisi: "Sekretaris & Humas", noWa: "081234567812", status: "Aktif" },
    { id: 3, nama: "Bagas Aditya", posisi: "Koordinator Olahraga", noWa: "081234567813", status: "Aktif" }
  ],
  iuran: [
    { id: 1, warga: "Budi Santoso", blok: "A-01", bulan: "2026-12", jenis: "Blok", nominal: 30000, status: "Lunas", tanggalBayar: "2026-12-02" },
    { id: 2, warga: "Budi Santoso", blok: "A-01", bulan: "2026-12", jenis: "Dansos", nominal: 15000, status: "Lunas", tanggalBayar: "2026-12-02" },
    { id: 3, warga: "Rizky Pratama", blok: "A-05", bulan: "2026-12", jenis: "17", nominal: 20000, status: "Belum Lunas", tanggalBayar: "-" },
    { id: 4, warga: "Hendra Wijaya", blok: "B-02", bulan: "2026-12", jenis: "Blok", nominal: 30000, status: "Lunas", tanggalBayar: "2026-12-01" }
  ],
  keuangan: [
    { id: 1, tanggal: "2026-12-01", jenis: "Pemasukan", kategori: "Iuran Warga", uraian: "Setoran iuran awal Desember", nominal: 100000 },
    { id: 2, tanggal: "2026-12-02", jenis: "Pengeluaran", kategori: "Kebersihan", uraian: "Pembelian plastik sampah & sapu", nominal: 85000 }
  ],
  informasi: [
    { id: 1, judul: "Kerja Bakti Bulanan Lingkungan", tanggal: "2026-12-06", kategori: "Kegiatan", isi: "Diharapkan seluruh warga hadir pukul 07.00 WIB membawa peralatan kebersihan ringan." },
    { id: 2, judul: "Pembayaran Iuran Rutin Bulan Desember", tanggal: "2026-12-02", kategori: "Keuangan", isi: "Pembayaran iuran dapat dilakukan melalui bendahara RT atau pencatatan langsung." }
  ],
  kegiatan: [
    { id: 1, nama: "Kerja Bakti & Pembersihan Drainase", tanggal: "2026-12-06", waktu: "07:00 WIB", lokasi: "Seluruh Blok RT 04", penanggungJawab: "Seksi Kebersihan", status: "Terjadwal" },
    { id: 2, nama: "Rapat Evaluasi Keamanan & Ronda", tanggal: "2026-12-13", waktu: "19:30 WIB", lokasi: "Pos Ronda Utama", penanggungJawab: "Ketua RT & Keamanan", status: "Terjadwal" }
  ],
  ronda: [
    { id: 1, hari: "Senin", shift: "22:00 - 03:00 WIB", petugas: "Budi Santoso, Rizky Pratama, Bagas Aditya", pos: "Pos Utama Blok A", status: "Aktif" },
    { id: 2, hari: "Rabu", shift: "22:00 - 03:00 WIB", petugas: "Hendra Wijaya, Darmanto, Naufal Hakim", pos: "Pos Utama Blok A", status: "Aktif" },
    { id: 3, hari: "Sabtu", shift: "22:00 - 04:00 WIB", petugas: "Agus Setiawan, Budi Santoso, Naufal Hakim", pos: "Pos Utama Blok A", status: "Aktif" }
  ],
  aspirasi: [
    { id: 1, pengirim: "Budi Santoso (A-01)", tanggal: "2026-12-01", topik: "Penerangan Jalan", isi: "Mohon penambahan lampu LED di ujung gang Blok A.", status: "Ditindaklanjuti" },
    { id: 2, pengirim: "Dewi Lestari (A-01)", tanggal: "2026-12-02", topik: "Bank Sampah", isi: "Usulan jadwal pilah sampah organik dan anorganik tiap akhir pekan.", status: "Baru" }
  ],
  kritikSaran: [
    { id: 1, pengirim: "Rizky Pratama (A-05)", tanggal: "2026-12-01", kategori: "Fasilitas", isi: "Sebaiknya papan pengumuman di pos ronda diperbarui agar mudah dibaca malam hari.", status: "Ditinjau" }
  ]
};

let appData = loadData();
let currentUser = loadSessionUser();
let currentPage = "dashboard";
let modalContext = null;

function isWargaRole() {
  return String(currentUser?.role || "").trim().toLowerCase() === "warga";
}

function denyWargaMutation(message = "Role Warga hanya dapat melihat data.") {
  showToast(message);
}

function normalizeRolesList(rawRoles, usersList) {
  const merged = [];
  const seen = new Set();

  const addRole = (val) => {
    const clean = String(val || "").trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(clean);
    }
  };

  DEFAULT_ROLES.forEach(addRole);
  if (Array.isArray(rawRoles)) rawRoles.forEach(addRole);
  if (Array.isArray(usersList)) usersList.forEach((u) => addRole(u?.role));

  return merged;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    const base = {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      settings: { ...structuredClone(DEFAULT_DATA.settings), ...(parsed.settings || {}) }
    };
    base.roles = normalizeRolesList(parsed.roles, base.users);
    return base;
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData(toastMessage) {
  appData.roles = normalizeRolesList(appData.roles, appData.users);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  syncHeaderInfo();
  if (toastMessage) showToast(toastMessage);
}

function resetAllDataToZero() {
  if (isWargaRole()) {
    denyWargaMutation();
    return;
  }

  const activeUserRecord = currentUser
    ? appData.users.find((u) => Number(u.id) === Number(currentUser.id))
    : null;

  appData = {
    ...structuredClone(DEFAULT_DATA),
    settings: { ...structuredClone(DEFAULT_DATA.settings), ...(appData.settings || {}) },
    roles: normalizeRolesList(appData.roles, []),
    users: activeUserRecord ? [{ ...activeUserRecord }] : [],
    warga: [],
    pengurus: [],
    karangTaruna: [],
    iuran: [],
    keuangan: [],
    informasi: [],
    kegiatan: [],
    ronda: [],
    aspirasi: [],
    kritikSaran: []
  };

  if (currentUser && !activeUserRecord) {
    appData.users.push({
      id: 1,
      nama: currentUser.nama || "Pengurus",
      username: currentUser.username || "admin",
      role: currentUser.role || "Ketua RT",
      passwordHash: simpleHash("123456")
    });
  }

  saveData("Semua data (termasuk data warga) telah direset menjadi nol.");
  renderPage(currentPage);
}

function loadSessionUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSessionUser(user) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}

function showToast(message) {
  const el = document.getElementById("toastNotification");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function nextId(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 1;
  return Math.max(...arr.map((x) => Number(x.id) || 0)) + 1;
}

function renderIconMarkup(settings) {
  if (settings.iconPhoto) {
    return `<img src="${escapeHtml(settings.iconPhoto)}" alt="Icon Desa">`;
  }
  return escapeHtml(settings.iconText || "WK");
}

function applyPastelGlassTheme() {
  const s = appData?.settings || DEFAULT_DATA.settings;
  const c1 = isValidHex(s.customColor1) ? s.customColor1 : "#38bdf8";
  const c2 = isValidHex(s.customColor2) ? s.customColor2 : "#c084fc";
  const c3 = isValidHex(s.customColor3) ? s.customColor3 : "#6ee7b7";

  const p1 = toPastelHex(c1, 0.55);
  const p2 = toPastelHex(c2, 0.58);
  const p3 = toPastelHex(c3, 0.58);
  const rgb1 = hexToRgb(c1);
  const rgb2 = hexToRgb(c2);
  const rgb3 = hexToRgb(c3);
  const rootStyle = document.documentElement.style;

  rootStyle.setProperty("--accent", c1);
  rootStyle.setProperty("--accent-2", c2);
  rootStyle.setProperty("--accent-3", c3);
  rootStyle.setProperty("--accent-1-rgb", `${rgb1.r}, ${rgb1.g}, ${rgb1.b}`);
  rootStyle.setProperty("--accent-2-rgb", `${rgb2.r}, ${rgb2.g}, ${rgb2.b}`);
  rootStyle.setProperty("--accent-3-rgb", `${rgb3.r}, ${rgb3.g}, ${rgb3.b}`);
  rootStyle.setProperty("--accent-soft", `rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.22)`);

  const bgPhoto = s.backgroundPhoto ? `url("${s.backgroundPhoto}")` : "none";
  rootStyle.setProperty("--custom-bg-photo", bgPhoto);

  const gradientLayer = s.backgroundPhoto
    ? `linear-gradient(135deg, rgba(${rgb1.r}, ${rgb1.g}, ${rgb1.b}, 0.36) 0%, rgba(${rgb2.r}, ${rgb2.g}, ${rgb2.b}, 0.32) 50%, rgba(${rgb3.r}, ${rgb3.g}, ${rgb3.b}, 0.36) 100%)`
    : `radial-gradient(circle at 12% 16%, ${p1}, transparent 46%),
       radial-gradient(circle at 86% 18%, ${p2}, transparent 44%),
       radial-gradient(circle at 72% 84%, ${p3}, transparent 48%),
       linear-gradient(135deg, ${p1} 0%, ${p2} 52%, ${p3} 100%)`;

  rootStyle.setProperty("--bg-gradient", gradientLayer);
}

function syncHeaderInfo() {
  const s = appData.settings;
  const labelWilayah = `${s.namaDesa || ""} • ${s.namaLingkungan || ""}`.replace(/^ • | • $/g, "");
  document.getElementById("sidebarSubtitle").textContent = labelWilayah;

  const envEl = document.getElementById("headerEnvName");
  if (envEl) {
    envEl.textContent = "";
    envEl.classList.add("hidden");
  }

  document.getElementById("bannerSubtext").textContent = labelWilayah;
  document.getElementById("brandIconBox").innerHTML = renderIconMarkup(s);
  document.getElementById("bannerIconBox").innerHTML = renderIconMarkup(s);
  document.getElementById("currentDateDisplay").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const badge = document.getElementById("sessionUserBadge");
  if (badge) {
    badge.textContent = "";
    badge.classList.add("hidden");
  }
}

function renderAuthGate() {
  const gate = document.getElementById("authGate");
  const appEl = document.getElementById("appContainer");

  if (currentUser) {
    gate.classList.add("hidden");
    appEl.classList.remove("hidden");
    return;
  }

  appEl.classList.add("hidden");
  gate.classList.remove("hidden");
  gate.innerHTML = `
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="auth-header">
          <h2>WargaKu — Masuk Sistem</h2>
          <p>${escapeHtml(appData.settings.namaDesa)} &bull; ${escapeHtml(appData.settings.namaLingkungan)}</p>
        </div>
        <div class="auth-tabs">
          <button type="button" class="auth-tab-btn active" id="tabLoginBtn">Login</button>
          <button type="button" class="auth-tab-btn" id="tabRegisterBtn">Daftar Akun</button>
        </div>
        <div id="authAlert" class="auth-alert hidden"></div>
        <form id="loginForm" class="auth-form">
          <div class="form-group">
            <label>Username</label>
            <input type="text" name="username" class="form-control" placeholder="ketuart / bendahara / warga01" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" name="password" class="form-control" required>
          </div>
          <button type="submit" class="btn btn-primary">Masuk</button>
        </form>
        <form id="registerForm" class="auth-form hidden">
          <div class="form-group">
            <label>Nama Lengkap</label>
            <input type="text" name="nama" class="form-control" required>
          </div>
          <div class="form-group">
            <label>Username</label>
            <input type="text" name="username" class="form-control" required>
          </div>
          <div class="form-group">
            <label>Password (min. 6 karakter)</label>
            <input type="password" name="password" class="form-control" minlength="6" required>
          </div>
          <button type="submit" class="btn btn-primary">Daftar sebagai Warga</button>
        </form>
      </div>
    </div>
  `;

  const tabLogin = document.getElementById("tabLoginBtn");
  const tabReg = document.getElementById("tabRegisterBtn");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");
  const alertBox = document.getElementById("authAlert");

  tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    alertBox.classList.add("hidden");
  });

  tabReg.addEventListener("click", () => {
    tabReg.classList.add("active");
    tabLogin.classList.remove("active");
    regForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    alertBox.classList.add("hidden");
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const username = String(fd.get("username") || "").trim().toLowerCase();
    const password = String(fd.get("password") || "");
    const found = appData.users.find(
      (u) => u.username.toLowerCase() === username && u.passwordHash === simpleHash(password)
    );
    if (!found) {
      alertBox.textContent = "Username atau password salah.";
      alertBox.className = "auth-alert auth-alert-error";
      return;
    }
    currentUser = { id: found.id, nama: found.nama, username: found.username, role: found.role };
    saveSessionUser(currentUser);
    renderAuthGate();
    syncHeaderInfo();
    renderPage(currentPage);
    showToast(`Selamat datang, ${currentUser.nama}`);
  });

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nama = String(fd.get("nama") || "").trim();
    const username = String(fd.get("username") || "").trim().toLowerCase();
    const password = String(fd.get("password") || "");
    if (appData.users.some((u) => u.username.toLowerCase() === username)) {
      alertBox.textContent = "Username sudah terdaftar.";
      alertBox.className = "auth-alert auth-alert-error";
      return;
    }
    const newUser = {
      id: nextId(appData.users),
      nama,
      username,
      role: "Warga",
      passwordHash: simpleHash(password)
    };
    appData.users.push(newUser);
    saveData();
    alertBox.textContent = "Registrasi berhasil. Silakan login.";
    alertBox.className = "auth-alert auth-alert-success";
    tabLogin.click();
  });
}

function getFinancialSummary() {
  const pemasukan = appData.keuangan
    .filter((k) => k.jenis === "Pemasukan")
    .reduce((acc, k) => acc + Number(k.nominal || 0), 0);
  const pengeluaran = appData.keuangan
    .filter((k) => k.jenis === "Pengeluaran")
    .reduce((acc, k) => acc + Number(k.nominal || 0), 0);
  const iuranLunas = appData.iuran
    .filter((i) => i.status === "Lunas")
    .reduce((acc, i) => acc + Number(i.nominal || 0), 0);
  const saldoKas = pemasukan - pengeluaran;
  return { pemasukan, pengeluaran, iuranLunas, saldoKas };
}

function renderDashboard(container) {
  const fin = getFinancialSummary();
  const totalWarga = appData.warga.length;
  const iuranLunasCount = appData.iuran.filter((i) => i.status === "Lunas").length;
  const rondaAktifCount = appData.ronda.filter((r) => r.status === "Aktif").length;

  const saldoPct = fin.pemasukan > 0
    ? Math.max(12, Math.min(92, Math.round((Math.max(0, fin.saldoKas) / fin.pemasukan) * 100)))
    : 35;
  const keluarPct = fin.pemasukan > 0
    ? Math.max(12, Math.min(92, Math.round((fin.pengeluaran / fin.pemasukan) * 100)))
    : 28;
  const iuranPct = appData.iuran.length > 0
    ? Math.max(12, Math.min(92, Math.round((iuranLunasCount / appData.iuran.length) * 100)))
    : 20;
  const rondaPct = appData.ronda.length > 0
    ? Math.max(15, Math.min(95, Math.round((rondaAktifCount / appData.ronda.length) * 100)))
    : 65;

  container.innerHTML = `
    <div class="dashboard-grid">
      <div class="card col-span-6">
        <div class="card-header">
          <h3 class="card-title">Informasi & Pengumuman Terbaru</h3>
          <button type="button" class="btn btn-outline btn-sm" data-goto="informasi">Lihat Semua</button>
        </div>
        <div class="list-stack">
          ${appData.informasi.length ? appData.informasi.slice(0, 3).map((item) => `
            <div class="list-item">
              <div class="list-item-top">
                <strong>${escapeHtml(item.judul)}</strong>
                <span class="badge badge-info">${escapeHtml(item.tanggal)}</span>
              </div>
              <p>${escapeHtml(item.isi)}</p>
            </div>
          `).join("") : `<div class="list-item"><p>Belum ada informasi atau pengumuman.</p></div>`}
        </div>
      </div>

      <div class="card col-span-6">
        <div class="card-header">
          <h3 class="card-title">Agenda Kegiatan Mendatang</h3>
          <button type="button" class="btn btn-outline btn-sm" data-goto="kegiatan">Lihat Semua</button>
        </div>
        <div class="list-stack">
          ${appData.kegiatan.length ? appData.kegiatan.slice(0, 3).map((k) => `
            <div class="list-item">
              <div class="list-item-top">
                <strong>${escapeHtml(k.nama)}</strong>
                <span class="badge badge-success">${escapeHtml(k.status)}</span>
              </div>
              <p>${escapeHtml(k.tanggal)} &bull; ${escapeHtml(k.waktu)} &bull; ${escapeHtml(k.lokasi)}</p>
            </div>
          `).join("") : `<div class="list-item"><p>Belum ada agenda kegiatan.</p></div>`}
        </div>
      </div>

      <div class="card col-span-12">
        <div class="card-header">
          <h3 class="card-title">Statistik Utama</h3>
          <span class="env-badge">3D Glass Bubble &bull; Air Mengalir</span>
        </div>
        <div class="stats-horizontal-row">
          <div class="bubble-stat-card">
            <div class="glass-bubble-3d" style="--water-level: ${saldoPct}%;">
              <div class="bubble-water-layer water-sky"></div>
              <span class="bubble-pct">${saldoPct}%</span>
              <span class="bubble-label">Kas</span>
            </div>
            <span class="bubble-stat-title">Saldo Kas</span>
            <strong class="bubble-stat-amount">${formatRupiah(fin.saldoKas)}</strong>
            <span class="bubble-stat-sub">Masuk ${formatRupiah(fin.pemasukan)}</span>
          </div>

          <div class="bubble-stat-card">
            <div class="glass-bubble-3d" style="--water-level: ${keluarPct}%;">
              <div class="bubble-water-layer water-rose"></div>
              <span class="bubble-pct">${keluarPct}%</span>
              <span class="bubble-label">Keluar</span>
            </div>
            <span class="bubble-stat-title">Pengeluaran</span>
            <strong class="bubble-stat-amount">${formatRupiah(fin.pengeluaran)}</strong>
            <span class="bubble-stat-sub">Total terpakai</span>
          </div>

          <div class="bubble-stat-card">
            <div class="glass-bubble-3d" style="--water-level: ${iuranPct}%;">
              <div class="bubble-water-layer water-mint"></div>
              <span class="bubble-pct">${iuranPct}%</span>
              <span class="bubble-label">Lunas</span>
            </div>
            <span class="bubble-stat-title">Iuran Lunas</span>
            <strong class="bubble-stat-amount">${iuranLunasCount}/${appData.iuran.length}</strong>
            <span class="bubble-stat-sub">${formatRupiah(fin.iuranLunas)}</span>
          </div>

          <div class="bubble-stat-card">
            <div class="glass-bubble-3d" style="--water-level: ${rondaPct}%;">
              <div class="bubble-water-layer water-lavender"></div>
              <span class="bubble-pct">${rondaPct}%</span>
              <span class="bubble-label">Ronda</span>
            </div>
            <span class="bubble-stat-title">Jadwal Ronda</span>
            <strong class="bubble-stat-amount">${rondaAktifCount} Shift Aktif</strong>
            <span class="bubble-stat-sub">${totalWarga} Warga terdaftar</span>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => renderPage(btn.dataset.goto));
  });
}

function renderWarga(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Data Kepala Keluarga</h3>
        <div class="toolbar-filters">
          <input type="text" id="searchWarga" class="search-input" placeholder="Cari nama atau no HP...">
          ${isWarga ? "" : `<button type="button" id="addWargaBtn" class="btn btn-primary btn-sm">+ Tambah Kepala Keluarga</button>`}
        </div>
      </div>
      <div class="list-stack" id="wargaListBody"></div>
    </div>
  `;

  const listBody = document.getElementById("wargaListBody");
  const searchInput = document.getElementById("searchWarga");

  const drawList = () => {
    const q = searchInput.value.trim().toLowerCase();
    const kepalaList = appData.warga.filter((w) => w.keterangan === "Kepala Keluarga");
    const items = kepalaList.filter((w) =>
      !q ||
      String(w.nama || "").toLowerCase().includes(q) ||
      String(w.hp || "").toLowerCase().includes(q)
    );

    listBody.innerHTML = items.length
      ? items.map((w) => `
          <div class="list-item">
            <div class="list-item-top">
              <div>
                <strong>${escapeHtml(w.nama)}</strong>
                <p style="margin-top: 2px; color: var(--text-muted); font-size: 0.86rem;">
                  No. HP: ${escapeHtml(w.hp || "-")}
                </p>
              </div>
              ${isWarga ? "" : `
                <div class="action-group">
                  <button type="button" class="btn-info-sm" data-info="${w.id}">Info</button>
                  <button type="button" class="btn-info-sm" data-family="${w.id}">Anggota Keluarga</button>
                  <button type="button" class="btn-edit-sm" data-edit="${w.id}">Edit</button>
                  <button type="button" class="btn-danger-sm" data-del="${w.id}">Hapus</button>
                </div>
              `}
            </div>
          </div>
        `).join("")
      : `<div class="list-item"><p>Tidak ada data kepala keluarga.</p></div>`;

    if (isWarga) return;

    listBody.querySelectorAll("[data-info]").forEach((btn) => {
      btn.addEventListener("click", () => openInfoKeluargaWindow(Number(btn.dataset.info)));
    });

    listBody.querySelectorAll("[data-family]").forEach((btn) => {
      btn.addEventListener("click", () => openAnggotaKeluargaWindow(Number(btn.dataset.family), drawList));
    });

    listBody.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openKepalaKeluargaModal(Number(btn.dataset.edit), drawList));
    });

    listBody.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        const target = appData.warga.find((x) => x.id === Number(btn.dataset.del));
        if (!target) return;
        appData.warga = appData.warga.filter((x) => x.id !== target.id && x.kk !== target.kk);
        saveData("Kepala keluarga & anggota terkait dihapus.");
        drawList();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addWargaBtn").addEventListener("click", () => openKepalaKeluargaModal(null, drawList));
  }
  searchInput.addEventListener("input", drawList);
  drawList();
}

function openInfoKeluargaWindow(kepalaId) {
  if (isWargaRole()) {
    denyWargaMutation();
    return;
  }

  const kepala = appData.warga.find((w) => w.id === kepalaId);
  if (!kepala) return;

  const famModal = document.getElementById("familyModal");
  const titleEl = document.getElementById("familyModalTitle");
  const subEl = document.getElementById("familyModalSubtitle");
  const bodyEl = document.getElementById("familyModalBody");
  const closeBtn = document.getElementById("closeFamilyModalBtn");

  const anggotaList = appData.warga.filter(
    (w) => w.kk === kepala.kk && w.keterangan !== "Kepala Keluarga"
  );
  const alamatLengkap = [
    kepala.blok ? `Blok ${kepala.blok}` : "",
    appData.settings?.namaLingkungan || "",
    appData.settings?.alamat || ""
  ].filter(Boolean).join(", ");

  titleEl.textContent = `Informasi Keluarga — ${kepala.nama}`;
  subEl.textContent = `No. KK: ${kepala.kk} • Total Jiwa: ${anggotaList.length + 1}`;

  bodyEl.innerHTML = `
    <div class="list-item">
      <div class="list-item-top">
        <strong>Profil Kepala Keluarga</strong>
        <span class="badge badge-info">${escapeHtml(kepala.status || "Tetap")}</span>
      </div>
      <p><strong>Nama:</strong> ${escapeHtml(kepala.nama)}</p>
      <p><strong>NIK:</strong> ${escapeHtml(kepala.nik || "-")}</p>
      <p><strong>No. KK:</strong> ${escapeHtml(kepala.kk || "-")}</p>
      <p><strong>No. HP:</strong> ${escapeHtml(kepala.hp || "-")}</p>
      <p><strong>Alamat:</strong> ${escapeHtml(alamatLengkap || "-")}</p>
    </div>

    <div class="list-item">
      <div class="list-item-top">
        <strong>Anggota Keluarga Terdaftar</strong>
        <span class="badge badge-success">${anggotaList.length} Anggota</span>
      </div>
      <div class="table-wrapper" style="margin-top: 8px;">
        <table>
          <thead>
            <tr><th>NIK</th><th>Nama</th><th>Hubungan</th><th>No. HP</th></tr>
          </thead>
          <tbody>
            ${anggotaList.length ? anggotaList.map((m) => `
              <tr>
                <td>${escapeHtml(m.nik || "-")}</td>
                <td><strong>${escapeHtml(m.nama)}</strong></td>
                <td><span class="badge badge-info">${escapeHtml(m.keterangan)}</span></td>
                <td>${escapeHtml(m.hp || "-")}</td>
              </tr>
            `).join("") : `<tr><td colspan="4">Belum ada anggota keluarga tambahan pada KK ini.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const closeFamilyWindow = () => famModal.classList.add("hidden");
  closeBtn.onclick = closeFamilyWindow;
  famModal.onclick = (e) => {
    if (e.target === famModal) closeFamilyWindow();
  };

  famModal.classList.remove("hidden");
}

function openKepalaKeluargaModal(id, onAfterSave) {
  if (isWargaRole()) {
    denyWargaMutation();
    return;
  }

  const item = id ? appData.warga.find((x) => x.id === id) : null;
  openModal(item ? "Edit Kepala Keluarga" : "Tambah Kepala Keluarga", `
    <div class="form-group"><label>NIK</label><input type="text" name="nik" class="form-control" value="${escapeHtml(item?.nik || "")}" required></div>
    <div class="form-group"><label>Nama Kepala Keluarga</label><input type="text" name="nama" class="form-control" value="${escapeHtml(item?.nama || "")}" required></div>
    <div class="form-row-2">
      <div class="form-group"><label>No. KK</label><input type="text" name="kk" class="form-control" value="${escapeHtml(item?.kk || "")}" required></div>
      <div class="form-group"><label>Blok / Rumah</label><input type="text" name="blok" class="form-control" value="${escapeHtml(item?.blok || "")}" required></div>
    </div>
    <div class="form-row-2">
      <div class="form-group"><label>No. HP</label><input type="text" name="hp" class="form-control" value="${escapeHtml(item?.hp || "")}"></div>
      <div class="form-group"><label>Status Kependudukan</label>
        <select name="status" class="form-control">
          <option value="Tetap" ${item?.status === "Tetap" ? "selected" : ""}>Tetap</option>
          <option value="Kontrak" ${item?.status === "Kontrak" ? "selected" : ""}>Kontrak</option>
        </select>
      </div>
    </div>
  `, (fd) => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    const payload = {
      nik: String(fd.get("nik") || "").trim(),
      nama: String(fd.get("nama") || "").trim(),
      kk: String(fd.get("kk") || "").trim(),
      blok: String(fd.get("blok") || "").trim(),
      hp: String(fd.get("hp") || "").trim(),
      status: String(fd.get("status") || "Tetap"),
      keterangan: "Kepala Keluarga"
    };
    if (item) {
      const oldKk = item.kk;
      Object.assign(item, payload);
      if (oldKk && oldKk !== payload.kk) {
        appData.warga.forEach((m) => {
          if (m.kk === oldKk && m.keterangan !== "Kepala Keluarga") {
            m.kk = payload.kk;
            m.blok = payload.blok;
          }
        });
      }
    } else {
      appData.warga.push({ id: nextId(appData.warga), ...payload });
    }
    saveData("Data kepala keluarga disimpan.");
    if (typeof onAfterSave === "function") onAfterSave();
  });
}

function openAnggotaKeluargaWindow(kepalaId, onAfterChange) {
  if (isWargaRole()) {
    denyWargaMutation();
    return;
  }

  const kepala = appData.warga.find((w) => w.id === kepalaId);
  if (!kepala) return;

  const famModal = document.getElementById("familyModal");
  const titleEl = document.getElementById("familyModalTitle");
  const subEl = document.getElementById("familyModalSubtitle");
  const bodyEl = document.getElementById("familyModalBody");
  const closeBtn = document.getElementById("closeFamilyModalBtn");

  titleEl.textContent = `Anggota Keluarga — ${kepala.nama}`;
  subEl.textContent = `No. KK: ${kepala.kk} • Blok ${kepala.blok}`;

  const renderWindowContent = () => {
    const anggotaList = appData.warga.filter(
      (w) => w.kk === kepala.kk && w.keterangan !== "Kepala Keluarga"
    );

    bodyEl.innerHTML = `
      <div class="list-item">
        <div class="list-item-top">
          <strong>Tambah Anggota Keluarga Baru</strong>
          <span class="badge badge-info">KK ${escapeHtml(kepala.kk)}</span>
        </div>
        <form id="addFamilyMemberForm" class="list-stack" style="margin-top: 8px;">
          <div class="form-row-2">
            <div class="form-group">
              <label>NIK Anggota</label>
              <input type="text" name="nik" class="form-control" required>
            </div>
            <div class="form-group">
              <label>Nama Lengkap</label>
              <input type="text" name="nama" class="form-control" required>
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Hubungan Keluarga</label>
              <select name="keterangan" class="form-control">
                <option value="Istri">Istri</option>
                <option value="Anak">Anak</option>
                <option value="Orang Tua">Orang Tua</option>
                <option value="Anggota Keluarga">Anggota Keluarga</option>
              </select>
            </div>
            <div class="form-group">
              <label>No. HP (Opsional)</label>
              <input type="text" name="hp" class="form-control">
            </div>
          </div>
          <div class="modal-actions">
            <button type="submit" class="btn btn-primary btn-sm">+ Simpan Anggota Keluarga</button>
          </div>
        </form>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr><th>NIK</th><th>Nama</th><th>Hubungan</th><th>No. HP</th><th>Aksi</th></tr>
          </thead>
          <tbody>
            ${anggotaList.length ? anggotaList.map((m) => `
              <tr>
                <td>${escapeHtml(m.nik)}</td>
                <td><strong>${escapeHtml(m.nama)}</strong></td>
                <td><span class="badge badge-success">${escapeHtml(m.keterangan)}</span></td>
                <td>${escapeHtml(m.hp || "-")}</td>
                <td>
                  <button type="button" class="btn-danger-sm" data-del-member="${m.id}">Hapus</button>
                </td>
              </tr>
            `).join("") : `<tr><td colspan="5">Belum ada anggota keluarga terdaftar di KK ini.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("addFamilyMemberForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      const fd = new FormData(e.target);
      appData.warga.push({
        id: nextId(appData.warga),
        nik: String(fd.get("nik") || "").trim(),
        nama: String(fd.get("nama") || "").trim(),
        kk: kepala.kk,
        blok: kepala.blok,
        hp: String(fd.get("hp") || "").trim(),
        status: kepala.status || "Tetap",
        keterangan: String(fd.get("keterangan") || "Anggota Keluarga")
      });
      saveData("Anggota keluarga ditambahkan.");
      renderWindowContent();
      if (typeof onAfterChange === "function") onAfterChange();
    });

    bodyEl.querySelectorAll("[data-del-member]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.warga = appData.warga.filter((x) => x.id !== Number(btn.dataset.delMember));
        saveData("Anggota keluarga dihapus.");
        renderWindowContent();
        if (typeof onAfterChange === "function") onAfterChange();
      });
    });
  };

  const closeFamilyWindow = () => {
    famModal.classList.add("hidden");
  };

  closeBtn.onclick = closeFamilyWindow;
  famModal.onclick = (e) => {
    if (e.target === famModal) closeFamilyWindow();
  };

  renderWindowContent();
  famModal.classList.remove("hidden");
}

function buildWargaSelectOptionsHtml(selectedName = "") {
  const uniqueNames = [];
  const seen = new Set();
  (appData.warga || []).forEach((w) => {
    const clean = String(w?.nama || "").trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueNames.push(clean);
    }
  });

  if (!uniqueNames.length) {
    return `<option value="">Belum ada data warga</option>`;
  }

  return uniqueNames
    .map((name) => {
      const isMatch = selectedName && name.toLowerCase() === String(selectedName).trim().toLowerCase();
      return `<option value="${escapeHtml(name)}" ${isMatch ? "selected" : ""}>${escapeHtml(name)}</option>`;
    })
    .join("");
}

function findWargaByName(name) {
  const clean = String(name || "").trim().toLowerCase();
  return (appData.warga || []).find((w) => String(w?.nama || "").trim().toLowerCase() === clean) || null;
}

function renderPengurus(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Data Pengurus Lingkungan</h3>
        ${isWarga ? "" : `<button type="button" id="addPengurusBtn" class="btn btn-primary btn-sm">+ Tambah Pengurus</button>`}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Nama</th><th>Jabatan</th><th>Blok</th><th>Periode</th><th>Status</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="pengurusBody"></tbody>
        </table>
      </div>
    </div>
  `;
  const tbody = document.getElementById("pengurusBody");
  const draw = () => {
    tbody.innerHTML = appData.pengurus.map((p) => `
      <tr>
        <td><strong>${escapeHtml(p.nama)}</strong></td>
        <td>${escapeHtml(p.jabatan)}</td>
        <td>${escapeHtml(p.blok)}</td>
        <td>${escapeHtml(p.periode)}</td>
        <td><span class="badge badge-success">${escapeHtml(p.status)}</span></td>
        ${isWarga ? "" : `<td><button type="button" class="btn-danger-sm" data-del="${p.id}">Hapus</button></td>`}
      </tr>
    `).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.pengurus = appData.pengurus.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Pengurus dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addPengurusBtn").addEventListener("click", () => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      const hasWarga = Array.isArray(appData.warga) && appData.warga.length > 0;
      openModal("Tambah Pengurus", `
        <div class="form-group">
          <label>Nama (Data Warga)</label>
          <select name="nama" class="form-control" ${hasWarga ? "required" : "disabled"}>
            ${buildWargaSelectOptionsHtml()}
          </select>
        </div>
        <div class="form-group">
          <label>Jabatan</label>
          <input type="text" name="jabatan" class="form-control" placeholder="Contoh: Ketua RT / Bendahara / Sekretaris" required>
        </div>
      `, (fd) => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        if (!hasWarga) {
          showToast("Tambahkan data warga terlebih dahulu.");
          return;
        }
        const nama = String(fd.get("nama") || "").trim();
        const jabatan = String(fd.get("jabatan") || "").trim();
        if (!nama || !jabatan) {
          showToast("Nama warga dan jabatan wajib diisi.");
          return;
        }
        const wargaMatch = findWargaByName(nama);
        appData.pengurus.push({
          id: nextId(appData.pengurus),
          nama,
          jabatan,
          blok: wargaMatch?.blok || "-",
          hp: wargaMatch?.hp || "-",
          periode: "2025 - 2028",
          status: "Aktif"
        });
        saveData("Pengurus ditambahkan.");
        draw();
      });
    });
  }
  draw();
}

function renderKarangTaruna(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Pengurus & Anggota Karang Taruna</h3>
        ${isWarga ? "" : `<button type="button" id="addKtBtn" class="btn btn-primary btn-sm">+ Tambah Anggota</button>`}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Nama</th><th>Jabatan</th><th>No. WA</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="ktBody"></tbody>
        </table>
      </div>
    </div>
  `;
  const tbody = document.getElementById("ktBody");

  const openKtModal = (id) => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    const item = id ? appData.karangTaruna.find((x) => Number(x.id) === Number(id)) : null;
    const hasWarga = Array.isArray(appData.warga) && appData.warga.length > 0;

    openModal(item ? "Edit Anggota Karang Taruna" : "Tambah Anggota Karang Taruna", `
      <div class="form-group">
        <label>Nama (Data Warga)</label>
        <select name="nama" class="form-control" ${hasWarga ? "required" : "disabled"}>
          ${buildWargaSelectOptionsHtml(item?.nama || "")}
        </select>
      </div>
      <div class="form-group">
        <label>Jabatan</label>
        <input type="text" name="posisi" class="form-control" value="${escapeHtml(item?.posisi || "")}" placeholder="Contoh: Ketua / Sekretaris / Anggota" required>
      </div>
    `, (fd) => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      if (!hasWarga) {
        showToast("Tambahkan data warga terlebih dahulu.");
        return;
      }
      const nama = String(fd.get("nama") || "").trim();
      const posisi = String(fd.get("posisi") || "").trim();
      if (!nama || !posisi) {
        showToast("Nama warga dan jabatan wajib diisi.");
        return;
      }
      const wargaMatch = findWargaByName(nama);
      const payload = {
        nama,
        posisi,
        noWa: wargaMatch?.hp || item?.noWa || item?.hp || "-",
        status: item?.status || "Aktif"
      };
      if (item) {
        Object.assign(item, payload);
        saveData("Anggota Karang Taruna diperbarui.");
      } else {
        appData.karangTaruna.push({ id: nextId(appData.karangTaruna), ...payload });
        saveData("Anggota ditambahkan.");
      }
      draw();
    });
  };

  const draw = () => {
    tbody.innerHTML = appData.karangTaruna.map((k) => `
      <tr>
        <td><strong>${escapeHtml(k.nama)}</strong></td>
        <td>${escapeHtml(k.posisi)}</td>
        <td>${escapeHtml(k.noWa || k.hp || "-")}</td>
        ${isWarga ? "" : `
          <td class="action-group">
            <button type="button" class="btn-edit-sm" data-edit="${k.id}">Edit</button>
            <button type="button" class="btn-danger-sm" data-del="${k.id}">Hapus</button>
          </td>
        `}
      </tr>
    `).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-edit]").forEach((b) => {
      b.addEventListener("click", () => openKtModal(Number(b.dataset.edit)));
    });

    tbody.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.karangTaruna = appData.karangTaruna.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Anggota dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addKtBtn").addEventListener("click", () => openKtModal(null));
  }
  draw();
}

function getBulkInvoiceTargets() {
  const kepalaList = (appData.warga || []).filter((w) => w.keterangan === "Kepala Keluarga");
  return kepalaList.length ? kepalaList : (appData.warga || []);
}

function createBulkMonthlyInvoices({ jenis, bulan, nominal }) {
  if (isWargaRole()) {
    denyWargaMutation();
    return false;
  }

  const cleanJenis = String(jenis || "Blok").trim();
  const cleanBulan = String(bulan || "2026-12").trim();
  const cleanNominal = Number(nominal || 0);
  const targetWarga = getBulkInvoiceTargets();

  if (!cleanBulan || cleanNominal < 1000) {
    showToast("Pilih bulan valid dan nominal minimal Rp 1.000.");
    return false;
  }

  if (!targetWarga.length) {
    showToast("Belum ada data warga untuk dibuatkan tagihan.");
    return false;
  }

  let createdCount = 0;
  let skippedCount = 0;

  targetWarga.forEach((w) => {
    const namaWarga = String(w.nama || "").trim();
    if (!namaWarga) return;

    const exists = (appData.iuran || []).some(
      (i) =>
        String(i.warga || "").trim().toLowerCase() === namaWarga.toLowerCase() &&
        String(i.jenis || "") === cleanJenis &&
        String(i.bulan || "") === cleanBulan
    );

    if (exists) {
      skippedCount += 1;
      return;
    }

    appData.iuran.push({
      id: nextId(appData.iuran),
      warga: namaWarga,
      blok: String(w.blok || "-").trim(),
      bulan: cleanBulan,
      jenis: cleanJenis,
      nominal: cleanNominal,
      status: "Belum Lunas",
      tanggalBayar: "-"
    });
    createdCount += 1;
  });

  if (createdCount > 0) {
    saveData(`${createdCount} tagihan iuran ${cleanJenis} (${cleanBulan}) dibuat${skippedCount ? `, ${skippedCount} dilewati` : ""}.`);
  } else {
    showToast(`Semua target (${skippedCount}) sudah memiliki tagihan ${cleanJenis} bulan ${cleanBulan}.`);
  }

  return true;
}

function openBulkMonthlyInvoiceModal(onSuccess) {
  if (isWargaRole()) {
    denyWargaMutation();
    return;
  }

  const targetWarga = getBulkInvoiceTargets();

  openModal("Buat Tagihan Massal Bulanan", `
    <div class="form-row-2">
      <div class="form-group">
        <label>Jenis Iuran</label>
        <select name="jenis" class="form-control">
          <option value="Blok">Blok</option>
          <option value="Dansos">Dansos</option>
          <option value="17">17</option>
        </select>
      </div>
      <div class="form-group">
        <label>Bulan Tagihan</label>
        <input type="month" name="bulan" class="form-control" value="2026-12" required>
      </div>
    </div>
    <div class="form-group">
      <label>Nominal per KK (Rp)</label>
      <input type="number" name="nominal" class="form-control" value="25000" min="1000" required>
    </div>
    <p style="font-size: 0.82rem; color: var(--text-muted);">
      Target otomatis: <strong>${targetWarga.length}</strong> data warga/KK. Tagihan dengan jenis dan bulan yang sama untuk warga yang sama tidak akan digandakan.
    </p>
  `, (fd) => {
    const done = createBulkMonthlyInvoices({
      jenis: fd.get("jenis"),
      bulan: fd.get("bulan"),
      nominal: fd.get("nominal")
    });
    if (done && typeof onSuccess === "function") {
      onSuccess();
    }
  });
}

function openRiwayatPembayaranWindow() {
  const famModal = document.getElementById("familyModal");
  const titleEl = document.getElementById("familyModalTitle");
  const subEl = document.getElementById("familyModalSubtitle");
  const bodyEl = document.getElementById("familyModalBody");
  const closeBtn = document.getElementById("closeFamilyModalBtn");

  const lunasList = (appData.iuran || []).filter((i) => i.status === "Lunas");
  const totalLunas = lunasList.reduce((sum, item) => sum + Number(item.nominal || 0), 0);

  titleEl.textContent = "Riwayat Pembayaran Iuran";
  subEl.textContent = `${lunasList.length} Transaksi Lunas • Total ${formatRupiah(totalLunas)}`;

  bodyEl.innerHTML = `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Tanggal Bayar</th>
            <th>Warga</th>
            <th>Blok</th>
            <th>Jenis</th>
            <th>Bulan</th>
            <th>Nominal</th>
          </tr>
        </thead>
        <tbody>
          ${lunasList.length ? lunasList.map((item) => `
            <tr>
              <td>${escapeHtml(item.tanggalBayar && item.tanggalBayar !== "-" ? item.tanggalBayar : "-")}</td>
              <td><strong>${escapeHtml(item.warga)}</strong></td>
              <td>${escapeHtml(item.blok)}</td>
              <td><span class="badge badge-info">${escapeHtml(item.jenis)}</span></td>
              <td>${escapeHtml(item.bulan)}</td>
              <td><strong>${formatRupiah(item.nominal)}</strong></td>
            </tr>
          `).join("") : `<tr><td colspan="6">Belum ada riwayat pembayaran iuran yang lunas.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  const closeWindow = () => famModal.classList.add("hidden");
  closeBtn.onclick = closeWindow;
  famModal.onclick = (e) => {
    if (e.target === famModal) closeWindow();
  };

  famModal.classList.remove("hidden");
}

function renderIuran(container) {
  const isWarga = isWargaRole();
  const jenisList = ["Blok", "Dansos", "17"];

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Iuran Warga (Belum Lunas)</h3>
        <div class="action-group">
          ${isWarga ? "" : `<button type="button" id="bulkIuranBtn" class="btn btn-primary btn-sm">Buat Tagihan Massal Bulanan</button>`}
          <button type="button" id="riwayatBayarBtn" class="btn btn-outline btn-sm">Riwayat Pembayaran</button>
        </div>
      </div>

      <div class="list-stack" id="iuranGroupedSections"></div>

      <div class="card-header" style="margin-top: 20px;">
        <h4 class="card-title">Rekap Iuran</h4>
      </div>
      <div id="iuranRekapArea" class="rekap-grid"></div>
    </div>
  `;

  const renderAll = () => {
    const groupedWrap = document.getElementById("iuranGroupedSections");
    groupedWrap.innerHTML = jenisList.map((jenis) => {
      const items = appData.iuran.filter((i) => i.jenis === jenis && i.status !== "Lunas");
      return `
        <div class="list-item">
          <div class="list-item-top">
            <strong>Iuran ${escapeHtml(jenis)}</strong>
            <span class="badge badge-warning">${items.length} belum lunas</span>
          </div>
          <div class="table-wrapper" style="margin-top: 8px;">
            <table>
              <thead><tr><th>Warga</th><th>Blok</th><th>Bulan</th><th>Nominal</th><th>Status</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
              <tbody>
                ${items.length ? items.map((item) => `
                  <tr>
                    <td><strong>${escapeHtml(item.warga)}</strong></td>
                    <td>${escapeHtml(item.blok)}</td>
                    <td>${escapeHtml(item.bulan)}</td>
                    <td>${formatRupiah(item.nominal)}</td>
                    <td><span class="badge badge-warning">${escapeHtml(item.status)}</span></td>
                    ${isWarga ? "" : `
                      <td class="action-group">
                        <button type="button" class="btn-success-sm" data-lunas="${item.id}">Lunas</button>
                        <button type="button" class="btn-danger-sm" data-del="${item.id}">Hapus</button>
                      </td>
                    `}
                  </tr>
                `).join("") : `<tr><td colspan="${isWarga ? 5 : 6}">Tidak ada warga yang belum lunas pada iuran ${escapeHtml(jenis)}.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }).join("");

    if (!isWarga) {
      groupedWrap.querySelectorAll("[data-lunas]").forEach((b) => {
        b.addEventListener("click", () => {
          if (isWargaRole()) {
            denyWargaMutation();
            return;
          }
          const target = appData.iuran.find((x) => x.id === Number(b.dataset.lunas));
          if (!target) return;
          target.status = "Lunas";
          target.tanggalBayar = new Date().toISOString().slice(0, 10);
          appData.keuangan.push({
            id: nextId(appData.keuangan),
            tanggal: target.tanggalBayar,
            jenis: "Pemasukan",
            kategori: `Iuran ${target.jenis}`,
            uraian: `Iuran ${target.jenis} - ${target.warga} (${target.bulan})`,
            nominal: Number(target.nominal || 0)
          });
          saveData(`Iuran ${target.jenis} (${target.warga}) lunas.`);
          renderAll();
        });
      });

      groupedWrap.querySelectorAll("[data-del]").forEach((b) => {
        b.addEventListener("click", () => {
          if (isWargaRole()) {
            denyWargaMutation();
            return;
          }
          appData.iuran = appData.iuran.filter((x) => x.id !== Number(b.dataset.del));
          saveData("Data iuran dihapus.");
          renderAll();
        });
      });
    }

    const rekapEl = document.getElementById("iuranRekapArea");
    const totalSemua = appData.iuran.reduce((s, x) => s + Number(x.nominal || 0), 0);
    const totalLunasSemua = appData.iuran.filter((x) => x.status === "Lunas").reduce((s, x) => s + Number(x.nominal || 0), 0);

    rekapEl.innerHTML = [
      ...jenisList.map((jenis) => {
        const list = appData.iuran.filter((x) => x.jenis === jenis);
        const belumLunasCount = list.filter((x) => x.status !== "Lunas").length;
        const lunas = list.filter((x) => x.status === "Lunas").reduce((s, x) => s + Number(x.nominal || 0), 0);
        const semua = list.reduce((s, x) => s + Number(x.nominal || 0), 0);
        return `
          <div class="rekap-box">
            <small>Rekap Iuran ${escapeHtml(jenis)}</small>
            <strong>${formatRupiah(lunas)}</strong>
            <small>Belum lunas: ${belumLunasCount} &bull; Tertagih: ${formatRupiah(semua)}</small>
          </div>
        `;
      }),
      `
        <div class="rekap-box">
          <small>Total Seluruh Iuran</small>
          <strong>${formatRupiah(totalLunasSemua)}</strong>
          <small>Total Tagihan: ${formatRupiah(totalSemua)}</small>
        </div>
      `
    ].join("");
  };

  if (!isWarga) {
    document.getElementById("bulkIuranBtn").addEventListener("click", () => {
      openBulkMonthlyInvoiceModal(renderAll);
    });
  }

  document.getElementById("riwayatBayarBtn").addEventListener("click", openRiwayatPembayaranWindow);

  renderAll();
}

function renderKeuangan(container) {
  const isWarga = isWargaRole();
  const fin = getFinancialSummary();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <div>
          <h3 class="card-title">Keuangan Lingkungan</h3>
          <small>Saldo Kas: <strong>${formatRupiah(fin.saldoKas)}</strong></small>
        </div>
        ${isWarga ? "" : `
          <div class="action-group">
            <button type="button" id="bulkTagihanBtn" class="btn btn-outline btn-sm">Buat Tagihan Massal Bulanan</button>
            <button type="button" id="addKasBtn" class="btn btn-primary btn-sm">+ Catat Transaksi</button>
          </div>
        `}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Tanggal</th><th>Jenis</th><th>Kategori</th><th>Uraian</th><th>Nominal</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="kasBody"></tbody>
        </table>
      </div>
    </div>
  `;
  const tbody = document.getElementById("kasBody");
  const draw = () => {
    tbody.innerHTML = appData.keuangan.map((k) => `
      <tr>
        <td>${escapeHtml(k.tanggal)}</td>
        <td><span class="badge ${k.jenis === "Pemasukan" ? "badge-success" : "badge-danger"}">${escapeHtml(k.jenis)}</span></td>
        <td>${escapeHtml(k.kategori)}</td>
        <td>${escapeHtml(k.uraian)}</td>
        <td>${formatRupiah(k.nominal)}</td>
        ${isWarga ? "" : `<td><button type="button" class="btn-danger-sm" data-del="${k.id}">Hapus</button></td>`}
      </tr>
    `).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.keuangan = appData.keuangan.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Transaksi dihapus.");
        renderKeuangan(container);
      });
    });
  };

  if (!isWarga) {
    document.getElementById("bulkTagihanBtn").addEventListener("click", () => {
      openBulkMonthlyInvoiceModal();
    });

    document.getElementById("addKasBtn").addEventListener("click", () => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      openModal("Catat Transaksi Kas", `
        <div class="form-row-2">
          <div class="form-group"><label>Tanggal</label><input type="date" name="tanggal" class="form-control" value="2026-12-02" required></div>
          <div class="form-group"><label>Jenis</label>
            <select name="jenis" class="form-control">
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Kategori</label><input type="text" name="kategori" class="form-control" required></div>
        <div class="form-group"><label>Uraian</label><input type="text" name="uraian" class="form-control" required></div>
        <div class="form-group"><label>Nominal (Rp)</label><input type="number" name="nominal" class="form-control" min="1000" required></div>
      `, (fd) => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.keuangan.push({
          id: nextId(appData.keuangan),
          tanggal: String(fd.get("tanggal") || "2026-12-02"),
          jenis: String(fd.get("jenis") || "Pemasukan"),
          kategori: String(fd.get("kategori") || "").trim(),
          uraian: String(fd.get("uraian") || "").trim(),
          nominal: Number(fd.get("nominal") || 0)
        });
        saveData("Transaksi disimpan.");
        renderKeuangan(container);
      });
    });
  }
  draw();
}

function renderInformasi(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Informasi & Pengumuman</h3>
        ${isWarga ? "" : `<button type="button" id="addInfoBtn" class="btn btn-primary btn-sm">+ Buat Pengumuman</button>`}
      </div>
      <div class="list-stack" id="infoList"></div>
    </div>
  `;
  const list = document.getElementById("infoList");
  const draw = () => {
    list.innerHTML = appData.informasi.map((item) => `
      <div class="list-item">
        <div class="list-item-top">
          <strong>${escapeHtml(item.judul)}</strong>
          ${isWarga ? "" : `<button type="button" class="btn-danger-sm" data-del="${item.id}">Hapus</button>`}
        </div>
        <p>${escapeHtml(item.isi)}</p>
        <small>${escapeHtml(item.tanggal)} &bull; ${escapeHtml(item.kategori)}</small>
      </div>
    `).join("");

    if (isWarga) return;

    list.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.informasi = appData.informasi.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Pengumuman dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addInfoBtn").addEventListener("click", () => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      openModal("Buat Pengumuman", `
        <div class="form-group"><label>Judul</label><input type="text" name="judul" class="form-control" required></div>
        <div class="form-row-2">
          <div class="form-group"><label>Tanggal</label><input type="date" name="tanggal" class="form-control" value="2026-12-02"></div>
          <div class="form-group"><label>Kategori</label><input type="text" name="kategori" class="form-control" value="Umum"></div>
        </div>
        <div class="form-group"><label>Isi Pengumuman</label><textarea name="isi" rows="3" class="form-control" required></textarea></div>
      `, (fd) => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.informasi.unshift({
          id: nextId(appData.informasi),
          judul: String(fd.get("judul") || "").trim(),
          tanggal: String(fd.get("tanggal") || "2026-12-02"),
          kategori: String(fd.get("kategori") || "Umum").trim(),
          isi: String(fd.get("isi") || "").trim()
        });
        saveData("Pengumuman dipublikasikan.");
        draw();
      });
    });
  }
  draw();
}

function renderKegiatan(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Agenda Kegiatan</h3>
        ${isWarga ? "" : `<button type="button" id="addAgendaBtn" class="btn btn-primary btn-sm">+ Tambah Agenda</button>`}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Kegiatan</th><th>Tanggal</th><th>Waktu</th><th>Lokasi</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="agendaBody"></tbody>
        </table>
      </div>
    </div>
  `;
  const tbody = document.getElementById("agendaBody");
  const draw = () => {
    tbody.innerHTML = appData.kegiatan.map((k) => `
      <tr>
        <td><strong>${escapeHtml(k.nama)}</strong></td>
        <td>${escapeHtml(k.tanggal)}</td>
        <td>${escapeHtml(k.waktu)}</td>
        <td>${escapeHtml(k.lokasi)}</td>
        ${isWarga ? "" : `<td><button type="button" class="btn-danger-sm" data-del="${k.id}">Hapus</button></td>`}
      </tr>
    `).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.kegiatan = appData.kegiatan.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Agenda dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addAgendaBtn").addEventListener("click", () => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      openModal("Tambah Agenda", `
        <div class="form-group"><label>Nama Kegiatan</label><input type="text" name="nama" class="form-control" required></div>
        <div class="form-row-2">
          <div class="form-group"><label>Tanggal</label><input type="date" name="tanggal" class="form-control" value="2026-12-10" required></div>
          <div class="form-group"><label>Waktu</label><input type="text" name="waktu" class="form-control" value="08:00 WIB"></div>
        </div>
        <div class="form-group"><label>Lokasi</label><input type="text" name="lokasi" class="form-control" required></div>
      `, (fd) => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.kegiatan.push({
          id: nextId(appData.kegiatan),
          nama: String(fd.get("nama") || "").trim(),
          tanggal: String(fd.get("tanggal") || "2026-12-10"),
          waktu: String(fd.get("waktu") || "08:00 WIB").trim(),
          lokasi: String(fd.get("lokasi") || "").trim(),
          penanggungJawab: "Pengurus RT",
          status: "Terjadwal"
        });
        saveData("Agenda ditambahkan.");
        draw();
      });
    });
  }
  draw();
}

function renderRonda(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Jadwal Ronda Malam</h3>
        ${isWarga ? "" : `<button type="button" id="addRondaBtn" class="btn btn-primary btn-sm">+ Tambah Jadwal</button>`}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Hari</th><th>Shift</th><th>Petugas</th><th>Pos</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="rondaBody"></tbody>
        </table>
      </div>
    </div>
  `;

  const tbody = document.getElementById("rondaBody");

  const openRondaModal = (id) => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }

    const item = id ? appData.ronda.find((x) => x.id === id) : null;
    openModal(item ? "Edit Jadwal Ronda" : "Tambah Jadwal Ronda", `
      <div class="form-group"><label>Hari</label><input type="text" name="hari" class="form-control" value="${escapeHtml(item?.hari || "")}" required></div>
      <div class="form-group"><label>Shift</label><input type="text" name="shift" class="form-control" value="${escapeHtml(item?.shift || "22:00 - 03:00 WIB")}" required></div>
      <div class="form-group"><label>Petugas</label><input type="text" name="petugas" class="form-control" value="${escapeHtml(item?.petugas || "")}" required></div>
      <div class="form-group"><label>Pos</label><input type="text" name="pos" class="form-control" value="${escapeHtml(item?.pos || "Pos Utama")}" required></div>
    `, (fd) => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      const payload = {
        hari: String(fd.get("hari") || "").trim(),
        shift: String(fd.get("shift") || "22:00 - 03:00 WIB").trim(),
        petugas: String(fd.get("petugas") || "").trim(),
        pos: String(fd.get("pos") || "Pos Utama").trim(),
        status: "Aktif"
      };
      if (item) Object.assign(item, payload);
      else appData.ronda.push({ id: nextId(appData.ronda), ...payload });
      saveData(item ? "Jadwal ronda diperbarui." : "Jadwal ronda ditambahkan.");
      draw();
    });
  };

  const draw = () => {
    tbody.innerHTML = appData.ronda.map((r) => `
      <tr>
        <td><strong>${escapeHtml(r.hari)}</strong></td>
        <td>${escapeHtml(r.shift)}</td>
        <td>${escapeHtml(r.petugas)}</td>
        <td>${escapeHtml(r.pos)}</td>
        ${isWarga ? "" : `
          <td class="action-group">
            <button type="button" class="btn-edit-sm" data-edit="${r.id}">Edit</button>
            <button type="button" class="btn-danger-sm" data-del="${r.id}">Hapus</button>
          </td>
        `}
      </tr>
    `).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-edit]").forEach((b) => {
      b.addEventListener("click", () => openRondaModal(Number(b.dataset.edit)));
    });
    tbody.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        appData.ronda = appData.ronda.filter((x) => x.id !== Number(b.dataset.del));
        saveData("Jadwal ronda dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addRondaBtn").addEventListener("click", () => openRondaModal(null));
  }
  draw();
}

function renderAspirasi(container) {
  const isWarga = isWargaRole();
  const statusBadgeClass = (st) => {
    if (st === "Selesai") return "badge-success";
    if (st === "Ditindaklanjuti") return "badge-warning";
    return "badge-info";
  };

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Aspirasi Warga</h3>
        <button type="button" id="addAspBtn" class="btn btn-primary btn-sm">+ Kirim Aspirasi</button>
      </div>
      <div class="list-stack" id="aspList"></div>
    </div>
  `;

  const list = document.getElementById("aspList");

  const draw = () => {
    list.innerHTML = appData.aspirasi.map((a) => `
      <div class="list-item">
        <div class="list-item-top">
          <strong>${escapeHtml(a.topik)}</strong>
          <div class="action-group">
            <span class="badge ${statusBadgeClass(a.status)}">${escapeHtml(a.status)}</span>
            ${isWarga ? "" : `
              <select class="form-control btn-sm" data-status-id="${a.id}">
                <option value="Baru" ${a.status === "Baru" ? "selected" : ""}>Baru</option>
                <option value="Ditindaklanjuti" ${a.status === "Ditindaklanjuti" ? "selected" : ""}>Ditindaklanjuti</option>
                <option value="Selesai" ${a.status === "Selesai" ? "selected" : ""}>Selesai</option>
              </select>
            `}
          </div>
        </div>
        <p>${escapeHtml(a.isi)}</p>
        <small>${escapeHtml(a.pengirim)} &bull; ${escapeHtml(a.tanggal)}</small>
      </div>
    `).join("");

    if (!isWarga) {
      list.querySelectorAll("[data-status-id]").forEach((sel) => {
        sel.addEventListener("change", () => {
          if (isWargaRole()) {
            denyWargaMutation("Role Warga tidak dapat mengubah status aspirasi.");
            return;
          }
          const target = appData.aspirasi.find((x) => x.id === Number(sel.dataset.statusId));
          if (!target) return;
          target.status = sel.value;
          saveData(`Status aspirasi diubah menjadi "${sel.value}".`);
          draw();
        });
      });
    }
  };

  document.getElementById("addAspBtn").addEventListener("click", () => {
    openModal("Kirim Aspirasi", `
      <div class="form-group"><label>Topik</label><input type="text" name="topik" class="form-control" required></div>
      <div class="form-group"><label>Isi Aspirasi</label><textarea name="isi" rows="3" class="form-control" required></textarea></div>
    `, (fd) => {
      appData.aspirasi.unshift({
        id: nextId(appData.aspirasi),
        pengirim: currentUser?.nama || "Warga",
        tanggal: "2026-12-02",
        topik: String(fd.get("topik") || "").trim(),
        isi: String(fd.get("isi") || "").trim(),
        status: "Baru"
      });
      saveData("Aspirasi terkirim.");
      draw();
    });
  });

  draw();
}

function renderKritikSaran(container) {
  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Kritik & Saran</h3>
        <button type="button" id="addKsBtn" class="btn btn-primary btn-sm">+ Kirim Kritik / Saran</button>
      </div>
      <div class="list-stack" id="ksList"></div>
    </div>
  `;
  const list = document.getElementById("ksList");
  const draw = () => {
    list.innerHTML = appData.kritikSaran.map((k) => `
      <div class="list-item">
        <div class="list-item-top">
          <strong>${escapeHtml(k.kategori)}</strong>
          <span class="badge badge-warning">${escapeHtml(k.status)}</span>
        </div>
        <p>${escapeHtml(k.isi)}</p>
        <small>${escapeHtml(k.pengirim)} &bull; ${escapeHtml(k.tanggal)}</small>
      </div>
    `).join("");
  };
  document.getElementById("addKsBtn").addEventListener("click", () => {
    openModal("Kirim Kritik & Saran", `
      <div class="form-group"><label>Kategori</label><input type="text" name="kategori" class="form-control" value="Pelayanan" required></div>
      <div class="form-group"><label>Isi</label><textarea name="isi" rows="3" class="form-control" required></textarea></div>
    `, (fd) => {
      appData.kritikSaran.unshift({
        id: nextId(appData.kritikSaran),
        pengirim: currentUser?.nama || "Warga",
        tanggal: "2026-12-02",
        kategori: String(fd.get("kategori") || "Pelayanan").trim(),
        isi: String(fd.get("isi") || "").trim(),
        status: "Ditinjau"
      });
      saveData("Kritik & saran terkirim.");
      draw();
    });
  });
  draw();
}

function renderPengaturan(container) {
  const isWarga = isWargaRole();
  const s = appData.settings;
  container.innerHTML = `
    <div class="dashboard-grid">
      <div class="card col-span-7">
        <div class="card-header"><h3 class="card-title">Ganti Identitas Desa</h3></div>
        <form id="formIdentitasDesa" class="list-stack">
          <div class="form-group">
            <label>Nama Desa / Kelurahan</label>
            <input type="text" name="namaDesa" class="form-control" value="${escapeHtml(s.namaDesa || "")}" ${isWarga ? "readonly" : "required"}>
          </div>
          <div class="form-group">
            <label>Nama Lingkungan / RT & RW</label>
            <input type="text" name="namaLingkungan" class="form-control" value="${escapeHtml(s.namaLingkungan)}" ${isWarga ? "readonly" : "required"}>
          </div>
          <div class="form-group">
            <label>Alamat Lengkap Desa / Sekretariat</label>
            <input type="text" name="alamat" class="form-control" value="${escapeHtml(s.alamat)}" ${isWarga ? "readonly" : "required"}>
          </div>
          ${isWarga ? "" : `<div><button type="submit" class="btn btn-primary">Simpan Identitas Desa</button></div>`}
        </form>
      </div>

      <div class="card col-span-5">
        <div class="card-header"><h3 class="card-title">Ganti Icon Desa</h3></div>
        <div class="list-stack">
          <div class="icon-preview-box">${renderIconMarkup(s)}</div>
          <div class="form-group">
            <label>Inisial / Kode Icon Desa</label>
            <input type="text" id="iconTextInput" class="form-control" maxlength="4" value="${escapeHtml(s.iconText || "WK")}" ${isWarga ? "readonly" : ""}>
          </div>
          ${isWarga ? "" : `
            <div class="form-group">
              <label>Upload Gambar Icon Desa</label>
              <input type="file" id="iconPhotoInput" class="form-control" accept="image/*">
            </div>
            <div class="action-group">
              <button type="button" id="saveIconTextBtn" class="btn btn-primary btn-sm">Simpan Inisial Icon</button>
              <button type="button" id="resetIconBtn" class="btn btn-outline btn-sm">Reset Icon</button>
            </div>
          `}
        </div>
      </div>
    </div>
  `;

  if (isWarga) return;

  document.getElementById("formIdentitasDesa").addEventListener("submit", (e) => {
    e.preventDefault();
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    const fd = new FormData(e.target);
    appData.settings.namaDesa = String(fd.get("namaDesa") || "").trim();
    appData.settings.namaLingkungan = String(fd.get("namaLingkungan") || "").trim();
    appData.settings.alamat = String(fd.get("alamat") || "").trim();
    saveData("Identitas desa berhasil diperbarui.");
    renderPage("pengaturan");
  });

  document.getElementById("saveIconTextBtn").addEventListener("click", () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    const val = String(document.getElementById("iconTextInput").value || "WK").trim() || "WK";
    appData.settings.iconText = val;
    appData.settings.iconPhoto = "";
    saveData("Icon desa diperbarui.");
    renderPage("pengaturan");
  });

  document.getElementById("iconPhotoInput").addEventListener("change", (e) => {
    if (isWargaRole()) {
      denyWargaMutation();
      e.target.value = "";
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Pilih file gambar valid.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_ICON_BYTES) {
      showToast("Ukuran icon maksimal 1 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      appData.settings.iconPhoto = String(reader.result || "");
      saveData("Gambar icon desa berhasil dipasang.");
      renderPage("pengaturan");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("resetIconBtn").addEventListener("click", () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    appData.settings.iconText = "WK";
    appData.settings.iconPhoto = "";
    saveData("Icon desa direset.");
    renderPage("pengaturan");
  });
}

function getAvailableRoles(extraRole) {
  return normalizeRolesList([
    ...(appData.roles || []),
    ...(extraRole ? [extraRole] : [])
  ], appData.users);
}

function buildRoleOptionsHtml(selectedRole, extraRole) {
  const roles = getAvailableRoles(extraRole);
  const chosen = selectedRole || (roles.includes("Warga") ? "Warga" : roles[0] || "Warga");
  return roles
    .map((r) => `<option value="${escapeHtml(r)}" ${r === chosen ? "selected" : ""}>${escapeHtml(r)}</option>`)
    .join("");
}

function buildRoleFieldGroupHtml(selectedRole, extraRole) {
  return `
    <div class="form-group">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 4px;">
        <label style="margin: 0;">Role</label>
        <button type="button" id="toggleNewRoleBtn" class="btn btn-outline btn-sm" style="padding: 2px 8px; font-size: 0.76rem;">+ Role Baru</button>
      </div>
      <select name="role" id="akunRoleSelect" class="form-control">
        ${buildRoleOptionsHtml(selectedRole, extraRole)}
      </select>
      <div id="newRoleCreatorBox" class="hidden" style="margin-top: 8px; display: none; gap: 6px; align-items: center;">
        <input type="text" id="newRoleNameInput" class="form-control" placeholder="Nama role baru (mis. Sekretaris)">
        <button type="button" id="saveNewRoleBtn" class="btn btn-primary btn-sm">Tambah</button>
      </div>
    </div>
  `;
}

function bindNewRoleCreator(onRoleAdded) {
  const toggleBtn = document.getElementById("toggleNewRoleBtn");
  const box = document.getElementById("newRoleCreatorBox");
  const input = document.getElementById("newRoleNameInput");
  const saveBtn = document.getElementById("saveNewRoleBtn");
  const selectEl = document.getElementById("akunRoleSelect");

  if (!toggleBtn || !box || !input || !saveBtn || !selectEl) return;

  const showBox = () => {
    box.classList.remove("hidden");
    box.style.display = "flex";
    input.focus();
  };

  const hideBox = () => {
    box.classList.add("hidden");
    box.style.display = "none";
    input.value = "";
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = box.style.display === "flex";
    if (isOpen) hideBox();
    else showBox();
  });

  const commitNewRole = () => {
    const rawName = String(input.value || "").trim();
    if (!rawName) {
      showToast("Masukkan nama role baru terlebih dahulu.");
      input.focus();
      return;
    }

    const existing = getAvailableRoles().find(
      (r) => r.toLowerCase() === rawName.toLowerCase()
    );
    const finalRoleName = existing || rawName;

    if (!existing) {
      appData.roles = [...getAvailableRoles(), finalRoleName];
      saveData(`Role "${finalRoleName}" ditambahkan.`);
    } else {
      showToast(`Role "${finalRoleName}" sudah tersedia.`);
    }

    selectEl.innerHTML = buildRoleOptionsHtml(finalRoleName, finalRoleName);
    selectEl.value = finalRoleName;
    hideBox();
    if (typeof onRoleAdded === "function") onRoleAdded(finalRoleName);
  };

  saveBtn.addEventListener("click", commitNewRole);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitNewRole();
    }
  });
}

function renderAkun(container) {
  const isWarga = isWargaRole();

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <h3 class="card-title">Kelola Akun Pengguna</h3>
        ${isWarga ? "" : `<button type="button" id="addAkunBtn" class="btn btn-primary btn-sm">+ Tambah Akun</button>`}
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Nama</th><th>Username</th><th>Role</th>${isWarga ? "" : "<th>Aksi</th>"}</tr></thead>
          <tbody id="akunBody"></tbody>
        </table>
      </div>
    </div>
  `;

  const tbody = document.getElementById("akunBody");

  const openAddAkunModal = () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }

    const wargaOptions = (appData.warga || [])
      .map((w) => {
        const infoTambahan = [
          w.keterangan ? escapeHtml(w.keterangan) : "",
          w.blok ? `Blok ${escapeHtml(w.blok)}` : ""
        ].filter(Boolean).join(" • ");
        return `<option value="${escapeHtml(w.nama)}">${escapeHtml(w.nama)}${infoTambahan ? ` (${infoTambahan})` : ""}</option>`;
      })
      .join("");

    openModal("Tambah Akun Pengguna", `
      <div class="form-group">
        <label>Pilih Warga Teregistrasi</label>
        <select name="nama" class="form-control" ${wargaOptions ? "required" : "disabled"}>
          ${wargaOptions || `<option value="">Belum ada data warga teregistrasi</option>`}
        </select>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Username</label>
          <input type="text" name="username" class="form-control" required>
        </div>
        ${buildRoleFieldGroupHtml("Warga")}
      </div>
      <div class="form-group">
        <label>Password (min. 6 karakter)</label>
        <input type="password" name="password" class="form-control" minlength="6" required>
      </div>
    `, (fd) => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      if (!wargaOptions) {
        showToast("Tambahkan data warga terlebih dahulu sebelum membuat akun.");
        return;
      }

      const nama = String(fd.get("nama") || "").trim();
      const username = String(fd.get("username") || "").trim().toLowerCase();
      const role = String(fd.get("role") || "Warga").trim() || "Warga";
      const password = String(fd.get("password") || "");

      const isRegisteredWarga = (appData.warga || []).some(
        (w) => String(w.nama || "").trim().toLowerCase() === nama.toLowerCase()
      );
      if (!nama || !isRegisteredWarga) {
        showToast("Pilih nama warga yang teregistrasi.");
        return;
      }

      if (!username) {
        showToast("Username wajib diisi.");
        return;
      }

      if (password.length < 6) {
        showToast("Password minimal 6 karakter.");
        return;
      }

      const duplicate = appData.users.some(
        (u) => String(u.username || "").toLowerCase() === username
      );
      if (duplicate) {
        showToast("Username sudah digunakan akun lain.");
        return;
      }

      appData.roles = getAvailableRoles(role);
      appData.users.push({
        id: nextId(appData.users),
        nama,
        username,
        role,
        passwordHash: simpleHash(password)
      });

      saveData("Akun baru berhasil ditambahkan.");
      draw();
    });

    bindNewRoleCreator();
  };

  const openEditAkunModal = (id) => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }

    const target = appData.users.find((u) => Number(u.id) === Number(id));
    if (!target) return;

    openModal("Edit Akun Pengguna", `
      <div class="form-group">
        <label>Nama Lengkap</label>
        <input type="text" name="nama" class="form-control" value="${escapeHtml(target.nama)}" required>
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Username</label>
          <input type="text" name="username" class="form-control" value="${escapeHtml(target.username)}" required>
        </div>
        ${buildRoleFieldGroupHtml(target.role, target.role)}
      </div>
      <div class="form-group">
        <label>Password Baru (Kosongkan jika tidak diubah)</label>
        <input type="password" name="password" class="form-control" minlength="6" placeholder="Min. 6 karakter">
      </div>
    `, (fd) => {
      if (isWargaRole()) {
        denyWargaMutation();
        return;
      }
      const nama = String(fd.get("nama") || "").trim();
      const username = String(fd.get("username") || "").trim().toLowerCase();
      const role = String(fd.get("role") || "Warga").trim() || "Warga";
      const password = String(fd.get("password") || "");

      if (!nama || !username) {
        showToast("Nama dan username wajib diisi.");
        return;
      }

      const duplicate = appData.users.some(
        (u) => Number(u.id) !== Number(target.id) && String(u.username || "").toLowerCase() === username
      );
      if (duplicate) {
        showToast("Username sudah digunakan akun lain.");
        return;
      }

      appData.roles = getAvailableRoles(role);
      target.nama = nama;
      target.username = username;
      target.role = role;
      if (password) {
        if (password.length < 6) {
          showToast("Password baru minimal 6 karakter.");
          return;
        }
        target.passwordHash = simpleHash(password);
      }

      if (currentUser && Number(currentUser.id) === Number(target.id)) {
        currentUser = {
          id: target.id,
          nama: target.nama,
          username: target.username,
          role: target.role
        };
        saveSessionUser(currentUser);
      }

      saveData("Akun berhasil diperbarui.");
      draw();
    });

    bindNewRoleCreator();
  };

  const draw = () => {
    tbody.innerHTML = appData.users.map((u) => {
      const isSelf = currentUser && Number(currentUser.id) === Number(u.id);
      return `
        <tr>
          <td><strong>${escapeHtml(u.nama)}</strong></td>
          <td>${escapeHtml(u.username)}</td>
          <td><span class="badge badge-info">${escapeHtml(u.role)}</span></td>
          ${isWarga ? "" : `
            <td class="action-group">
              <button type="button" class="btn-edit-sm" data-edit-akun="${u.id}">Edit</button>
              <button type="button" class="btn-danger-sm" data-del-akun="${u.id}" ${isSelf ? "disabled title=\"Akun sedang login\"" : ""}>Hapus</button>
            </td>
          `}
        </tr>
      `;
    }).join("");

    if (isWarga) return;

    tbody.querySelectorAll("[data-edit-akun]").forEach((btn) => {
      btn.addEventListener("click", () => openEditAkunModal(Number(btn.dataset.editAkun)));
    });

    tbody.querySelectorAll("[data-del-akun]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isWargaRole()) {
          denyWargaMutation();
          return;
        }
        const id = Number(btn.dataset.delAkun);
        if (currentUser && Number(currentUser.id) === id) {
          showToast("Akun yang sedang aktif login tidak bisa dihapus.");
          return;
        }
        appData.users = appData.users.filter((u) => Number(u.id) !== id);
        saveData("Akun berhasil dihapus.");
        draw();
      });
    });
  };

  if (!isWarga) {
    document.getElementById("addAkunBtn").addEventListener("click", openAddAkunModal);
  }
  draw();
}

function openChangeCredentialsModal() {
  if (!currentUser) {
    showToast("Silakan login terlebih dahulu.");
    return;
  }

  const userRecord = appData.users.find((u) => Number(u.id) === Number(currentUser.id));
  if (!userRecord) {
    showToast("Data akun tidak ditemukan.");
    return;
  }

  openModal("Ubah Username & Password", `
    <div class="form-group">
      <label>Username Baru</label>
      <input type="text" name="username" class="form-control" value="${escapeHtml(userRecord.username)}" required>
    </div>
    <div class="form-row-2">
      <div class="form-group">
        <label>Password Baru (Kosongkan jika tidak diubah)</label>
        <input type="password" name="newPassword" class="form-control" minlength="6" placeholder="Min. 6 karakter">
      </div>
      <div class="form-group">
        <label>Konfirmasi Password Baru</label>
        <input type="password" name="confirmPassword" class="form-control" minlength="6" placeholder="Ulangi password baru">
      </div>
    </div>
  `, (fd) => {
    const newUsername = String(fd.get("username") || "").trim().toLowerCase();
    const newPassword = String(fd.get("newPassword") || "");
    const confirmPassword = String(fd.get("confirmPassword") || "");

    if (!newUsername) {
      showToast("Username tidak boleh kosong.");
      return;
    }

    const isDuplicate = appData.users.some(
      (u) => Number(u.id) !== Number(userRecord.id) && String(u.username || "").toLowerCase() === newUsername
    );
    if (isDuplicate) {
      showToast("Username sudah digunakan akun lain.");
      return;
    }

    if (newPassword || confirmPassword) {
      if (newPassword.length < 6) {
        showToast("Password baru minimal 6 karakter.");
        return;
      }
      if (newPassword !== confirmPassword) {
        showToast("Konfirmasi password tidak cocok.");
        return;
      }
      userRecord.passwordHash = simpleHash(newPassword);
    }

    userRecord.username = newUsername;
    currentUser = {
      ...currentUser,
      username: userRecord.username
    };
    saveSessionUser(currentUser);
    saveData("Username & password berhasil diperbarui.");
    if (currentPage === "lain" || currentPage === "akun") {
      renderPage(currentPage);
    }
  });
}

function renderLain(container) {
  const isWarga = isWargaRole();
  const s = appData.settings;
  const c1 = isValidHex(s.customColor1) ? s.customColor1 : "#38bdf8";
  const c2 = isValidHex(s.customColor2) ? s.customColor2 : "#c084fc";
  const c3 = isValidHex(s.customColor3) ? s.customColor3 : "#6ee7b7";
  const hasPhoto = Boolean(s.backgroundPhoto);

  container.innerHTML = `
    <div class="dashboard-grid">
      <div class="card col-span-6">
        <div class="card-header"><h3 class="card-title">Warna Tema Custom</h3></div>
        <form id="customColorForm" class="list-stack">
          <div class="form-row-2">
            <div class="form-group">
              <label for="customColor1">Warna Utama</label>
              <input type="color" id="customColor1" class="form-control" value="${escapeHtml(c1)}" ${isWarga ? "disabled" : ""}>
            </div>
            <div class="form-group">
              <label for="customColor2">Warna Gradasi Kedua</label>
              <input type="color" id="customColor2" class="form-control" value="${escapeHtml(c2)}" ${isWarga ? "disabled" : ""}>
            </div>
          </div>
          <div class="form-group">
            <label for="customColor3">Warna Gradasi Ketiga</label>
            <input type="color" id="customColor3" class="form-control" value="${escapeHtml(c3)}" ${isWarga ? "disabled" : ""}>
          </div>
          ${isWarga ? "" : `
            <div class="action-group">
              <button type="submit" class="btn btn-primary btn-sm">Simpan Warna Tema</button>
              <button type="button" id="resetCustomColorBtn" class="btn btn-outline btn-sm">Reset Pastel Bawaan</button>
            </div>
          `}
        </form>
      </div>

      <div class="card col-span-6">
        <div class="card-header"><h3 class="card-title">Background Foto Lokal</h3></div>
        <div class="list-stack">
          <div class="bg-photo-preview" style="${hasPhoto ? `background-image: url(&quot;${escapeHtml(s.backgroundPhoto)}&quot;);` : ""}">
            ${hasPhoto ? "" : "Belum ada foto background lokal"}
          </div>
          ${isWarga ? "" : `
            <input type="file" id="bgPhotoFileInput" class="form-control" accept="image/*">
            <div class="action-group">
              <button type="button" id="removeBgPhotoBtn" class="btn btn-outline btn-sm">Hapus Foto Background</button>
            </div>
          `}
        </div>
      </div>

      <div class="card col-span-12">
        <div class="card-header">
          <h3 class="card-title">Keamanan Akun</h3>
          <span class="env-badge">${escapeHtml(currentUser?.username || "-")}</span>
        </div>
        <div class="list-item">
          <div class="list-item-top">
            <div>
              <strong>Ubah Username & Password</strong>
              <p style="margin-top: 2px; color: var(--text-muted); font-size: 0.86rem;">
                Perbarui username login dan password akun aktif (${escapeHtml(currentUser?.nama || "Tamu")}).
              </p>
            </div>
            ${isWarga ? "" : `<button type="button" id="openChangeCredentialsBtn" class="btn btn-primary btn-sm">Ubah Username & Password</button>`}
          </div>
        </div>
      </div>

      <div class="card col-span-12">
        <div class="card-header">
          <h3 class="card-title">Reset Data Sistem</h3>
          <span class="badge badge-danger">Hapus Semua Data</span>
        </div>
        <div class="list-item">
          <div class="list-item-top">
            <div>
              <strong>Reset Semua Data ke Nol</strong>
              <p style="margin-top: 2px; color: var(--text-muted); font-size: 0.86rem;">
                Menghapus seluruh data warga, pengurus, karang taruna, iuran, keuangan, pengumuman, kegiatan, ronda, aspirasi, dan kritik/saran menjadi kosong/nol.
              </p>
            </div>
            ${isWarga ? "" : `<button type="button" id="resetAllZeroBtn" class="btn-danger-sm">Reset Semua Data ke Nol</button>`}
          </div>
        </div>
      </div>
    </div>
  `;

  if (isWarga) return;

  const c1El = document.getElementById("customColor1");
  const c2El = document.getElementById("customColor2");
  const c3El = document.getElementById("customColor3");

  const onLiveColor = () => {
    if (isWargaRole()) return;
    appData.settings.customColor1 = c1El.value;
    appData.settings.customColor2 = c2El.value;
    appData.settings.customColor3 = c3El.value;
    applyPastelGlassTheme();
  };

  c1El.addEventListener("input", onLiveColor);
  c2El.addEventListener("input", onLiveColor);
  c3El.addEventListener("input", onLiveColor);

  document.getElementById("customColorForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    appData.settings.customColor1 = c1El.value;
    appData.settings.customColor2 = c2El.value;
    appData.settings.customColor3 = c3El.value;
    applyPastelGlassTheme();
    saveData("Warna tema custom disimpan.");
  });

  document.getElementById("resetCustomColorBtn").addEventListener("click", () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    appData.settings.customColor1 = "#38bdf8";
    appData.settings.customColor2 = "#c084fc";
    appData.settings.customColor3 = "#6ee7b7";
    applyPastelGlassTheme();
    saveData("Warna tema direset ke pastel bawaan.");
    renderPage("lain");
  });

  document.getElementById("bgPhotoFileInput").addEventListener("change", (e) => {
    if (isWargaRole()) {
      denyWargaMutation();
      e.target.value = "";
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Pilih file gambar valid.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_BG_PHOTO_BYTES) {
      showToast("Ukuran foto maksimal 2 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      appData.settings.backgroundPhoto = String(reader.result || "");
      applyPastelGlassTheme();
      saveData("Background foto lokal diterapkan.");
      renderPage("lain");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("removeBgPhotoBtn").addEventListener("click", () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    appData.settings.backgroundPhoto = "";
    applyPastelGlassTheme();
    saveData("Foto background dihapus.");
    renderPage("lain");
  });

  document.getElementById("openChangeCredentialsBtn").addEventListener("click", openChangeCredentialsModal);

  document.getElementById("resetAllZeroBtn").addEventListener("click", () => {
    if (isWargaRole()) {
      denyWargaMutation();
      return;
    }
    const confirmed = window.confirm(
      "Yakin ingin menghapus SEMUA data (termasuk data warga, iuran, keuangan, dan jadwal) menjadi nol?"
    );
    if (!confirmed) return;
    resetAllDataToZero();
  });
}

const PAGE_META = {
  dashboard: { title: "Dashboard", renderer: renderDashboard },
  warga: { title: "Data Warga", renderer: renderWarga },
  pengurus: { title: "Data Pengurus", renderer: renderPengurus },
  karangtaruna: { title: "Karang Taruna", renderer: renderKarangTaruna },
  iuran: { title: "Iuran Warga", renderer: renderIuran },
  keuangan: { title: "Keuangan Lingkungan", renderer: renderKeuangan },
  informasi: { title: "Informasi & Pengumuman", renderer: renderInformasi },
  kegiatan: { title: "Agenda Kegiatan", renderer: renderKegiatan },
  ronda: { title: "Jadwal Ronda Malam", renderer: renderRonda },
  aspirasi: { title: "Aspirasi", renderer: renderAspirasi },
  kritiksaran: { title: "Kritik & Saran", renderer: renderKritikSaran },
  pengaturan: { title: "Identitas & Icon Desa", renderer: renderPengaturan },
  akun: { title: "Kelola Akun", renderer: renderAkun },
  lain: { title: "Lain-Lain & Utilitas", renderer: renderLain }
};

function renderPage(pageKey) {
  const meta = PAGE_META[pageKey] ? pageKey : "dashboard";
  currentPage = meta;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === meta);
  });
  document.getElementById("pageTitle").textContent = PAGE_META[meta].title;
  const contentArea = document.getElementById("contentArea");
  contentArea.innerHTML = "";
  PAGE_META[meta].renderer(contentArea);
  closeSidebar();
}

function openModal(title, fieldsHtml, onSubmit) {
  modalContext = onSubmit;
  document.getElementById("modalTitle").textContent = title;
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    ${fieldsHtml}
    <div class="modal-actions">
      <button type="button" id="cancelModalBtn" class="btn btn-outline btn-sm">Batal</button>
      <button type="submit" class="btn btn-primary btn-sm">Simpan</button>
    </div>
  `;
  document.getElementById("appModal").classList.remove("hidden");
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
}

function closeModal() {
  modalContext = null;
  document.getElementById("appModal").classList.add("hidden");
}

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarOverlay").classList.add("active");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("active");
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .catch((err) => {
          console.error("Registrasi Service Worker gagal:", err);
        });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyPastelGlassTheme();
  renderAuthGate();
  syncHeaderInfo();
  registerServiceWorker();

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => renderPage(btn.dataset.page));
  });

  document.getElementById("openSidebarBtn").addEventListener("click", openSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
  document.getElementById("sidebarOverlay").addEventListener("click", closeSidebar);
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);

  document.getElementById("modalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (typeof modalContext === "function") {
      modalContext(new FormData(e.target));
    }
    closeModal();
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    saveSessionUser(null);
    renderAuthGate();
    syncHeaderInfo();
    showToast("Anda telah logout.");
  });

  if (currentUser) {
    renderPage(currentPage);
  }
});
