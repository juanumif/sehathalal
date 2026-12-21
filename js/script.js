/* ==========================================================================
   1. TEMA PERANGKAT (AUTO / LIGHT / DARK)
   ========================================================================== */
(function initDeviceTheme() {
  const STORAGE_KEY = "sehatHalalTheme";
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function resolveTheme(mode) {
    if (mode === "light" || mode === "dark") return mode;
    return mediaQuery.matches ? "dark" : "light";
  }

  function applyTheme(mode = "auto") {
    const effective = resolveTheme(mode);
    document.documentElement.setAttribute("data-bs-theme", effective);

    if (mode === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", mode);

    const icon = document.getElementById("themeToggleIcon");
    if (icon) {
      icon.className =
        mode === "auto" ? "bi bi-circle-half" : effective === "dark" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
    }
  }

  applyTheme(localStorage.getItem(STORAGE_KEY) || "auto");
  mediaQuery.addEventListener("change", () => {
    if ((localStorage.getItem(STORAGE_KEY) || "auto") === "auto") applyTheme("auto");
  });

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const order = ["auto", "light", "dark"];
      const current = localStorage.getItem(STORAGE_KEY) || "auto";
      const next = order[(order.indexOf(current) + 1) % order.length];
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  });
})();

/* ==========================================================================
   2. DATA KATALOG PRODUK & MITRA UMKM
   ========================================================================== */
const baseProducts = [
  {
    id: 1, name: "Madu Hutan Habbatussauda Plus", category: "Imunitas", price: 50000, stock: 24, soldLabel: "1.2RB+ terjual",
    umkm: "UMKM Madu Barokah Bandung", bpom: "POM TR 213648911", halal: "ID32110000458210922", expired: "Desember 2027",
    composition: "Madu Hutan Murni, Ekstrak Habbatussauda (Nigella sativa), Propolis.",
    benefit: "Membantu memelihara daya tahan tubuh dan stamina harian.",
    honestNote: "Bukan obat pengganti terapi medis dokter; tidak dianjurkan untuk anak usia di bawah 1 tahun.",
    icon: "bi-droplet-fill"
  },
  {
    id: 2, name: "Kapsul Temulawak & Kunyit Ekstrak", category: "Pencernaan", price: 45000, stock: 18, soldLabel: "890+ terjual",
    umkm: "Herbal Sehat Priangan", bpom: "POM TR 203371452", halal: "ID32110000891230423", expired: "Oktober 2027",
    composition: "Ekstrak Curcuma xanthorrhiza 300 mg, Ekstrak Curcuma longa 200 mg.",
    benefit: "Membantu memelihara kesehatan fungsi pencernaan.",
    honestNote: "Dikonsumsi setelah makan; konsultasikan bila memiliki riwayat gangguan empedu.",
    icon: "bi-capsule-pill"
  },
  {
    id: 3, name: "Sabun Herbal Daun Bidara & Zaitun", category: "Skincare Herbal", price: 35000, stock: 30, soldLabel: "2.4RB+ terjual",
    umkm: "Alami Care UMKM", bpom: "NA 18230500412", halal: "ID32110001123980124", expired: "Agustus 2027",
    composition: "Minyak Zaitun, Ekstrak Daun Bidara, VCO (Virgin Coconut Oil).",
    benefit: "Membantu membersihkan kulit dan menjaga kelembapan kulit.",
    honestNote: "Kesesuaian hasil dapat berbeda pada tiap jenis kulit.",
    icon: "bi-flower1"
  },
  {
    id: 4, name: "Wedang Jahe Merah & Serai Instan", category: "Imunitas", price: 50000, stock: 15, soldLabel: "640+ terjual",
    umkm: "Rempah Nusantara Lokal", bpom: "P-IRT 2133273011452-27", halal: "ID32110000674321123", expired: "November 2027",
    composition: "Jahe Merah, Serai, Kayu Manis, Gula Aren.",
    benefit: "Membantu menghangatkan tubuh dan menyegarkan badan setelah beraktivitas.",
    honestNote: "Mengandung gula aren alami; perhatikan porsi konsumsi bila membatasi gula.",
    icon: "bi-cup-hot-fill"
  }
];

const extraCatalog = [
  ["Madu Randu Murni Nusantara", "Imunitas", 55000, "bi-droplet-fill"],
  ["Madu Klanceng Trigona Asli", "Imunitas", 85000, "bi-droplet-fill"],
  ["Madu Kaliandra Pegunungan", "Imunitas", 60000, "bi-droplet-fill"],
  ["Madu Multiflora Hutan Liar", "Imunitas", 58000, "bi-droplet-fill"],
  ["Madu Manuka Blend Lokal", "Imunitas", 95000, "bi-droplet-fill"],
  ["Propolis Brazil Ekstrak Cair", "Imunitas", 75000, "bi-shield-check"],
  ["Kapsul Habbatussauda Oil 60s", "Imunitas", 62000, "bi-capsule-pill"],
  ["Kapsul Sambiloto Ekstrak Murni", "Imunitas", 45000, "bi-capsule-pill"],
  ["Kapsul Meniran Imun Booster", "Imunitas", 48000, "bi-capsule-pill"],
  ["Kapsul Daun Kelor Organik", "Imunitas", 42000, "bi-leaf"],
  ["Serbuk Daun Kelor Superfood", "Imunitas", 38000, "bi-leaf"],
  ["Sari Kurma Ajwa Madinah", "Imunitas", 65000, "bi-droplet-fill"],
  ["Sari Kurma Angkak Plus", "Imunitas", 52000, "bi-droplet-fill"],
  ["Royal Jelly Segar Botol", "Imunitas", 90000, "bi-droplet-fill"],
  ["Bee Pollen Granul Alami", "Imunitas", 68000, "bi-flower1"],
  ["Kapsul Ginseng Jawa Ekstrak", "Imunitas", 55000, "bi-capsule-pill"],
  ["Kapsul Pasak Bumi Herbal", "Imunitas", 72000, "bi-capsule-pill"],
  ["Teh Rosella Merah Organik", "Imunitas", 29000, "bi-cup-hot-fill"],
  ["Kopi Rempah Kapulaga & Jahe", "Imunitas", 44000, "bi-cup-hot-fill"],
  ["Sari Lemon Murni 500ml", "Imunitas", 52000, "bi-droplet-fill"],
  ["Madu Batuk Gurah Fluba", "Imunitas", 55000, "bi-droplet-fill"],
  ["Kapsul Gurah Daun Srigunggu", "Imunitas", 50000, "bi-capsule-pill"],
  ["Permen Herbal Jahe & Mint", "Imunitas", 18000, "bi-stars"],
  ["Minyak Kayu Putih Asli Ambon", "Imunitas", 42000, "bi-droplet-fill"],
  ["Balsam Herbal Jahe Merah", "Imunitas", 25000, "bi-bandaid"],
  ["Sirup Herbal Legakan Tenggorokan", "Imunitas", 48000, "bi-droplet-fill"],
  ["Teh Bunga Telang & Serai", "Imunitas", 30000, "bi-cup-hot-fill"],
  ["Minyak Eucalyptus Murni 30ml", "Imunitas", 46000, "bi-droplet-fill"],
  ["Inhaler Aromaterapi Mint Herbal", "Imunitas", 20000, "bi-wind"],
  ["Semprotan Mulut Propolis Mint", "Imunitas", 44000, "bi-shield-check"],
  ["Madu Lambung Kunyit Putih", "Pencernaan", 58000, "bi-droplet-fill"],
  ["Kapsul Kunyit Asam Prima", "Pencernaan", 40000, "bi-capsule-pill"],
  ["Teh Daun Jati Cina Herbal", "Pencernaan", 28000, "bi-cup-hot-fill"],
  ["Kapsul Daun Binahong Ekstrak", "Pencernaan", 46000, "bi-capsule-pill"],
  ["Serbuk Temulawak Instan Alami", "Pencernaan", 35000, "bi-cup-hot-fill"],
  ["Kapsul Lidah Buaya Pencernaan", "Pencernaan", 44000, "bi-capsule-pill"],
  ["Kapsul Gamat Emas Teripang", "Pencernaan", 88000, "bi-capsule-pill"],
  ["Madu Maag Sari Kurma", "Pencernaan", 60000, "bi-droplet-fill"],
  ["Kapsul Adas Manis & Kayu Manis", "Pencernaan", 42000, "bi-capsule-pill"],
  ["Minuman Serat Psyllium Herbal", "Pencernaan", 65000, "bi-cup-hot-fill"],
  ["Cuka Apel Fermentasi Alami", "Pencernaan", 54000, "bi-droplet-fill"],
  ["Teh Peppermint & Jahe", "Pencernaan", 32000, "bi-cup-hot-fill"],
  ["Kapsul Daun Salam & Sambiloto", "Pencernaan", 41000, "bi-capsule-pill"],
  ["Kapsul Bawang Putih Tunggal", "Pencernaan", 59000, "bi-capsule-pill"],
  ["Madu Zuriat & Kunyit", "Pencernaan", 63000, "bi-droplet-fill"],
  ["Wedang Uwuh Rempah Jogja", "Pencernaan", 32000, "bi-cup-hot-fill"],
  ["Bandrek Susu Rempah Priangan", "Pencernaan", 30000, "bi-cup-hot-fill"],
  ["Bajigur Gula Aren Tradisional", "Pencernaan", 28000, "bi-cup-hot-fill"],
  ["Sekoteng Rempah Hangat Sachet", "Pencernaan", 26000, "bi-cup-hot-fill"],
  ["Jamu Beras Kencur Segar Bubuk", "Pencernaan", 34000, "bi-cup-hot-fill"],
  ["Jamu Kunyit Asam Gula Jawa", "Pencernaan", 33000, "bi-cup-hot-fill"],
  ["Jamu Sinom Segar Tradisional", "Pencernaan", 31000, "bi-cup-hot-fill"],
  ["Gula Semut Aren Organik 250g", "Pencernaan", 27000, "bi-bag-heart"],
  ["Kapsul Daun Katuk Pelancar ASI", "Pencernaan", 43000, "bi-capsule-pill"],
  ["Teh Daun Katuk & Fenugreek", "Pencernaan", 35000, "bi-cup-hot-fill"],
  ["Susu Almond Booster ASI", "Pencernaan", 65000, "bi-cup-hot-fill"],
  ["Madu Anak Syamil Ceria", "Pencernaan", 48000, "bi-droplet-fill"],
  ["Madu Anak Ikan Gabus Plus", "Pencernaan", 56000, "bi-droplet-fill"],
  ["Teh Chamomile Bunga Utuh", "Pencernaan", 38000, "bi-cup-hot-fill"],
  ["Teh Valerian & Lemon Balm", "Pencernaan", 45000, "bi-cup-hot-fill"],
  ["Sabun Kefir Susu Kambing", "Skincare Herbal", 32000, "bi-flower1"],
  ["Sabun Kunyit & Madu Wajah", "Skincare Herbal", 28000, "bi-flower1"],
  ["Sabun Arang Aktif Bambu", "Skincare Herbal", 30000, "bi-flower1"],
  ["Sabun Sereh Wangi Alami", "Skincare Herbal", 25000, "bi-flower1"],
  ["Sabun Daun Sirih Hijau", "Skincare Herbal", 27000, "bi-flower1"],
  ["Minyak Zaitun Extra Virgin 100ml", "Skincare Herbal", 45000, "bi-droplet-fill"],
  ["Minyak Kemiri Bakar Asli", "Skincare Herbal", 36000, "bi-droplet-fill"],
  ["Minyak Almond Manis Skincare", "Skincare Herbal", 52000, "bi-droplet-fill"],
  ["Minyak Jojoba Organik", "Skincare Herbal", 64000, "bi-droplet-fill"],
  ["Lulur Rempah Pengantin Jawa", "Skincare Herbal", 38000, "bi-sparkles"],
  ["Masker Bengkoang & Susu Beras", "Skincare Herbal", 26000, "bi-flower1"],
  ["Masker Daun Kelor Antioksidan", "Skincare Herbal", 29000, "bi-flower1"],
  ["Masker Teh Hijau Matcha", "Skincare Herbal", 31000, "bi-flower1"],
  ["Air Mawar Murni Penyegar", "Skincare Herbal", 24000, "bi-droplet-fill"],
  ["Gel Lidah Buaya 99% Alami", "Skincare Herbal", 39000, "bi-flower1"],
  ["Lip Balm Madu & Shea Butter", "Skincare Herbal", 22000, "bi-heart"],
  ["Minyak Argan Rambut & Kulit", "Skincare Herbal", 78000, "bi-droplet-fill"],
  ["Minyak Telon Sereh Plus", "Skincare Herbal", 36000, "bi-droplet-fill"],
  ["Minyak Cengkeh Aromaterapi", "Skincare Herbal", 34000, "bi-droplet-fill"],
  ["Essential Oil Lavender Murni", "Skincare Herbal", 55000, "bi-moon-stars-fill"],
  ["Essential Oil Lemongrass Fresh", "Skincare Herbal", 48000, "bi-wind"],
  ["Essential Oil Peppermint Cool", "Skincare Herbal", 50000, "bi-wind"],
  ["Essential Oil Sandalwood Cendana", "Skincare Herbal", 72000, "bi-flower1"],
  ["Minyak Pijat Urut Rempah", "Skincare Herbal", 40000, "bi-droplet-fill"],
  ["Garam Mandi Epsom & Lavender", "Skincare Herbal", 42000, "bi-sparkles"],
  ["Roll On Aromaterapi Bidara", "Skincare Herbal", 26000, "bi-flower1"],
  ["Minyak Kutus Herbal 100ml", "Skincare Herbal", 85000, "bi-droplet-fill"],
  ["Minyak Kemiri Bayi Lembut", "Skincare Herbal", 34000, "bi-droplet-fill"],
  ["Minyak Telon Lavender Bayi", "Skincare Herbal", 38000, "bi-droplet-fill"],
  ["Sabun Mandi Bayi Chamomile", "Skincare Herbal", 32000, "bi-flower1"],
  ["Madu Ibu Hamil Kurma & Zaitun", "Skincare Herbal", 60000, "bi-heart-pulse-fill"],
  ["Madu Ibu Menyusui Almond", "Skincare Herbal", 58000, "bi-heart-pulse-fill"],
  ["Balsam Hangat Lembut Anak", "Skincare Herbal", 27000, "bi-bandaid"],
  ["Toner Daun Pegagan Centella", "Skincare Herbal", 43000, "bi-droplet-fill"],
  ["Clay Mask Kaolin & Sirih", "Skincare Herbal", 37000, "bi-flower1"],
  ["Body Butter Cacao & Madu", "Skincare Herbal", 49000, "bi-heart"]
];

const umkmPartners = [
  "UMKM Madu Barokah Bandung", "Herbal Sehat Priangan", "Alami Care UMKM", "Rempah Nusantara Lokal",
  "Tani Herbal Lembang", "Griya Jamu Sunda", "Sari Alam Garut", "Barokah Thibbun Nabawi"
];

const generatedProducts = extraCatalog.map(([name, category, price, icon], idx) => {
  const id = baseProducts.length + idx + 1;
  const umkm = umkmPartners[idx % umkmPartners.length];
  let benefit = "Membantu memelihara daya tahan tubuh dan stamina harian.";
  let composition = "Ekstrak bahan herbal terstandar sesuai label kemasan UMKM.";
  let honestNote = "Bukan obat pengganti terapi medis dokter; ikuti aturan pakai.";

  if (category === "Pencernaan") {
    benefit = "Membantu memelihara kesehatan pencernaan dan kenyamanan tubuh.";
    composition = "Kombinasi rimpang dan herbal pilihan tanpa pewarna sintetis.";
    honestNote = "Konsumsi sesuai anjuran; konsultasikan bila memiliki keluhan kronis.";
  } else if (category === "Skincare Herbal") {
    benefit = "Membantu merawat kebersihan dan kelembapan kulit secara alami.";
    composition = "Minyak nabati, ekstrak botani, dan bahan pendukung terverifikasi.";
    honestNote = "Kesesuaian hasil dapat berbeda pada tiap jenis kulit.";
  }

  return {
    id, name, category, price,
    stock: 10 + ((id * 5) % 30),
    soldLabel: `${300 + ((id * 47) % 1800)}+ terjual`,
    umkm,
    bpom: category === "Skincare Herbal" ? `NA 18230${String(5000 + id).slice(-4)}` : `POM TR ${213000000 + id * 731}`,
    halal: `ID32110000${String(450000 + id * 19).slice(-6)}26`,
    expired: id % 2 === 0 ? "Desember 2027" : "Oktober 2027",
    composition, benefit, honestNote, icon
  };
});

const products = [...baseProducts, ...generatedProducts];

/* ==========================================================================
   3. STATE GLOBAL & HELPER
   ========================================================================== */
const ITEMS_PER_PAGE = 15;
let currentPage = 1;
let currentFiltered = [...products];
let cart = [];
let pendingOrder = null;
let activeDetailProduct = null;
let activeVariant = null;
let activeQty = 1;
let activeReviewFilter = "all";

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);
}

function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function getVariantsForProduct(product) {
  const base = product.price;
  return [
    { label: "Reguler (1x)", multiplier: 1, price: base },
    { label: "Bundling Hemat (2x)", multiplier: 2, price: Math.round(base * 2 * 0.94) },
    { label: "Paket Keluarga (3x)", multiplier: 3, price: Math.round(base * 3 * 0.9) }
  ];
}

function getProductAvgRating(productId) {
  try {
    const all = JSON.parse(localStorage.getItem("sh_product_reviews_v1") || "{}");
    const list = Array.isArray(all[String(productId)]) ? all[String(productId)] : [];
    if (!list.length) return null;
    const avg = list.reduce((acc, r) => acc + Number(r.rating || 0), 0) / list.length;
    return { avg: avg.toFixed(1), count: list.length };
  } catch {
    return null;
  }
}

/* ==========================================================================
   4. RENDER KATALOG ALA MARKETPLACE
   ========================================================================== */
function renderProducts(list) {
  const container = document.getElementById("product-list");
  if (!container) return;

  currentFiltered = list;
  const countEl = document.getElementById("product-count");
  if (countEl) countEl.textContent = `(${list.length} produk tampil)`;

  const totalPages = Math.max(1, Math.ceil(list.length / ITEMS_PER_PAGE));
  if (currentPage > totalPages) currentPage = 1;
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = `<div class="col-12"><div class="alert alert-secondary text-center mb-0">Produk tidak ditemukan.</div></div>`;
    renderPagination(0);
    return;
  }

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = list.slice(start, start + ITEMS_PER_PAGE);

  pageItems.forEach((product) => {
    const ratingInfo = getProductAvgRating(product.id);
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
      <div class="card mp-card h-100 rounded-3 overflow-hidden">
        <div class="mp-thumb text-white">
          <div class="mp-badge-top">
            <span class="badge text-bg-light text-success">BPOM</span>
            <span class="badge text-bg-warning">Halal</span>
          </div>
          <span class="mp-promo-pill">Syariah</span>
          <i class="bi ${product.icon} display-5"></i>
          <small class="mt-2 opacity-75">${escapeHtml(product.category)}</small>
        </div>
        <div class="card-body p-2 d-flex flex-column">
          <div class="small fw-semibold text-truncate mb-1" title="${escapeHtml(product.name)}">${escapeHtml(product.name)}</div>
          <div class="mb-2"><span class="mp-tag-pill">${escapeHtml(product.umkm.split(" ").slice(0, 3).join(" "))}</span></div>
          <div class="d-flex justify-content-between align-items-baseline mt-auto mb-2">
            <span class="mp-price-main">${formatRupiah(product.price)}</span>
            <span class="small sh-muted">${ratingInfo ? `★ ${ratingInfo.avg}` : product.soldLabel}</span>
          </div>
          <div class="d-grid gap-1">
            <button type="button" class="btn btn-outline-success btn-sm py-1" onclick="showProductDetail(${product.id})">
              Detail Kurasi
            </button>
            <button type="button" class="btn btn-success btn-sm py-1 js-add-to-cart" data-product-id="${product.id}">
              + Keranjang
            </button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  let nav = document.getElementById("catalog-pagination");
  const listContainer = document.getElementById("product-list");
  if (!listContainer) return;

  if (!nav) {
    nav = document.createElement("nav");
    nav.id = "catalog-pagination";
    nav.className = "mt-5";
    listContainer.parentElement.appendChild(nav);
  }
  if (totalPages <= 1) {
    nav.innerHTML = "";
    return;
  }

  let buttons = "";
  for (let i = 1; i <= totalPages; i++) {
    buttons += `<li class="page-item ${i === currentPage ? "active" : ""}"><button type="button" class="page-link" onclick="goToPage(${i})">${i}</button></li>`;
  }
  nav.innerHTML = `
    <ul class="pagination justify-content-center flex-wrap mb-0">
      <li class="page-item ${currentPage === 1 ? "disabled" : ""}"><button type="button" class="page-link" onclick="goToPage(${currentPage - 1})">Prev</button></li>
      ${buttons}
      <li class="page-item ${currentPage === totalPages ? "disabled" : ""}"><button type="button" class="page-link" onclick="goToPage(${currentPage + 1})">Next</button></li>
    </ul>
  `;
}

function goToPage(page) {
  const totalPages = Math.max(1, Math.ceil(currentFiltered.length / ITEMS_PER_PAGE));
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderProducts(currentFiltered);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterProducts() {
  const searchEl = document.getElementById("searchInput");
  const catEl = document.getElementById("categoryFilter");
  if (!searchEl || !catEl) return;

  const keyword = searchEl.value.trim().toLowerCase();
  const category = catEl.value;
  currentPage = 1;

  renderProducts(
    products.filter(
      (item) =>
        (item.name.toLowerCase().includes(keyword) || item.umkm.toLowerCase().includes(keyword)) &&
        (category === "all" || item.category === category)
    )
  );
}

/* ==========================================================================
   5. MODAL DETAIL PRODUK ALA MARKETPLACE (VARIAN, QTY, BELI SEKARANG)
   ========================================================================== */
function renderDetailPanel() {
  if (!activeDetailProduct || !activeVariant) return;
  const p = activeDetailProduct;
  const variants = getVariantsForProduct(p);
  const ratingInfo = getProductAvgRating(p.id);

  document.getElementById("modalProductTitle").textContent = p.name;
  document.getElementById("modalProductBody").innerHTML = `
    <div class="row g-4 align-items-start">
      <div class="col-lg-5">
        <div class="mp-detail-hero text-white">
          <div class="d-flex gap-2 mb-3">
            <span class="badge text-bg-light text-success">BPOM Terverifikasi</span>
            <span class="badge text-bg-warning">Halal</span>
          </div>
          <i class="bi ${p.icon}" style="font-size: 4.5rem;"></i>
          <div class="mt-3 small opacity-75 text-center">${escapeHtml(p.umkm)}</div>
        </div>
        <div class="alert alert-success small mt-3 mb-0">
          <div class="fw-bold mb-1"><i class="bi bi-shield-check me-1"></i>Verifikasi Kurasi Farmasi</div>
          <div>BPOM: <strong>${escapeHtml(p.bpom)}</strong></div>
          <div>Halal: <strong>${escapeHtml(p.halal)}</strong></div>
          <div>Kedaluwarsa: <strong>${escapeHtml(p.expired)}</strong></div>
        </div>
      </div>

      <div class="col-lg-7">
        <div class="d-flex flex-wrap gap-3 small mb-2 align-items-center">
          <span class="fw-bold text-success">${ratingInfo ? `★ ${ratingInfo.avg} (${ratingInfo.count} Ulasan)` : "Belum ada rating"}</span>
          <span class="sh-muted">|</span>
          <span class="sh-muted">${escapeHtml(p.soldLabel)}</span>
        </div>

        <div class="mp-price-box mb-3">
          <span class="mp-price-main fs-3">${formatRupiah(activeVariant.price)}</span>
          <span class="badge text-bg-success-subtle text-success ms-2">Bebas Riba &amp; Transparan</span>
        </div>

        <div class="mb-3">
          <div class="small fw-semibold sh-muted mb-2">Kemasan / Varian</div>
          <div class="d-flex flex-wrap gap-2">
            ${variants.map((v) => `
              <button type="button" class="mp-variant-btn ${v.label === activeVariant.label ? "active" : ""}" data-variant-label="${escapeHtml(v.label)}">
                ${escapeHtml(v.label)}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
          <span class="small fw-semibold sh-muted">Kuantitas</span>
          <div class="mp-qty-group">
            <button type="button" id="mpQtyMinus">-</button>
            <input type="number" id="mpQtyInput" min="1" max="${p.stock}" value="${activeQty}" />
            <button type="button" id="mpQtyPlus">+</button>
          </div>
          <span class="small sh-muted">Tersedia ${p.stock}</span>
        </div>

        <div class="d-flex flex-wrap gap-2 mb-3">
          <button type="button" class="btn mp-btn-cart-outline px-4 py-2 js-detail-add-cart" data-product-id="${p.id}">
            <i class="bi bi-cart-plus me-1"></i> Masukkan Keranjang
          </button>
          <button type="button" class="btn btn-success px-4 py-2 js-detail-buy-now" data-product-id="${p.id}">
            Beli Sekarang
          </button>
        </div>

        <p class="small mb-1"><strong>Komposisi:</strong> ${escapeHtml(p.composition)}</p>
        <p class="small mb-2"><strong>Manfaat:</strong> ${escapeHtml(p.benefit)}</p>
        <div class="alert alert-secondary small mb-0">
          <strong>Prinsip Shidiq &amp; Anti-Tadlis:</strong> ${escapeHtml(p.honestNote)}
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll(".mp-variant-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = variants.find((v) => v.label === btn.getAttribute("data-variant-label"));
      if (chosen) {
        activeVariant = chosen;
        activeQty = 1;
        renderDetailPanel();
      }
    });
  });

  document.getElementById("mpQtyMinus")?.addEventListener("click", () => {
    activeQty = Math.max(1, activeQty - 1);
    document.getElementById("mpQtyInput").value = activeQty;
  });

  document.getElementById("mpQtyPlus")?.addEventListener("click", () => {
    activeQty = Math.min(p.stock, activeQty + 1);
    document.getElementById("mpQtyInput").value = activeQty;
  });

  document.getElementById("mpQtyInput")?.addEventListener("change", (e) => {
    const val = Math.max(1, Math.min(p.stock, Number(e.target.value) || 1));
    activeQty = val;
    e.target.value = val;
  });
}

function showProductDetail(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  activeDetailProduct = product;
  activeVariant = getVariantsForProduct(product)[0];
  activeQty = 1;
  activeReviewFilter = "all";

  document.querySelectorAll(".mp-filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-filter-star") === "all");
  });

  renderDetailPanel();
  bootstrap.Modal.getOrCreateInstance(document.getElementById("productDetailModal")).show();
}

/* ==========================================================================
   6. KERANJANG & PEMBAYARAN SYARIAH
   ========================================================================== */
function addToCart(id, qty = 1, customVariant = null) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const variantLabel = customVariant?.label || "Reguler (1x)";
  const unitPrice = customVariant?.price || product.price;
  const effectiveQty = Math.max(1, Number(qty) || 1) * (customVariant?.multiplier || 1);
  const cartKey = `${product.id}__${variantLabel}`;

  const found = cart.find((item) => item.cartKey === cartKey);
  if (found) {
    if (found.qty + effectiveQty <= product.stock) found.qty += effectiveQty;
    else {
      alert("Stok produk sudah mencapai batas maksimum.");
      return;
    }
  } else {
    cart.push({ ...product, cartKey, variantLabel, price: unitPrice, qty: Math.min(product.stock, effectiveQty) });
  }
  updateCartUI();
}

function removeFromCart(cartKey) {
  cart = cart.filter((item) => item.cartKey !== cartKey);
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById("cart-badge");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!badge || !cartItems || !cartTotal || !checkoutBtn) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  badge.textContent = totalQty;
  cartTotal.textContent = formatRupiah(totalPrice);
  checkoutBtn.disabled = cart.length === 0;

  if (!cart.length) {
    cartItems.innerHTML = `<div class="text-center sh-muted small py-5">Keranjang masih kosong.</div>`;
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="d-flex justify-content-between align-items-center border-bottom py-2">
      <div>
        <div class="fw-semibold small">${escapeHtml(item.name)}</div>
        <div class="sh-muted small">${escapeHtml(item.variantLabel)} • ${item.qty} x ${formatRupiah(item.price)}</div>
      </div>
      <button type="button" class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${escapeHtml(item.cartKey)}')">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `).join("");
}

function openPaymentModal(payment, totalPrice) {
  const invoiceCode = "SHL-" + Date.now().toString().slice(-6);
  pendingOrder = { invoiceCode, payment, totalPrice };

  document.getElementById("paymentModalTitle").textContent = payment;
  const bodyEl = document.getElementById("paymentModalBody");

  if (payment === "QRIS Syariah") {
    const qrisPayload = `SEHATHALAL.ID|INV:${invoiceCode}|TOTAL:${totalPrice}|SYARIAH-NO-RIBA`;
    bodyEl.innerHTML = `
      <div class="badge text-bg-success-subtle text-success border border-success-subtle mb-2">QRIS Syariah • Bebas Riba &amp; Transparan</div>
      <div class="fw-bold fs-4 text-success mb-2">${formatRupiah(totalPrice)}</div>
      <div class="small sh-muted mb-3">Kode Tagihan: <strong>${invoiceCode}</strong></div>
      <div class="qris-box mb-3"><div id="qris-code-container"></div></div>
      <div class="small sh-muted">Scan kode QR menggunakan mobile banking syariah atau e-wallet.</div>
    `;
    const qrContainer = document.getElementById("qris-code-container");
    qrContainer.innerHTML = "";
    if (typeof QRCode !== "undefined") {
      new QRCode(qrContainer, { text: qrisPayload, width: 180, height: 180, colorDark: "#14532d", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
    }
  } else {
    const vaNumber = payment.includes("BSI") ? "880126114458036" : "887926114458036";
    bodyEl.innerHTML = `
      <div class="badge text-bg-success-subtle text-success border border-success-subtle mb-2">Transfer Virtual Account Syariah • Bebas Riba</div>
      <div class="fw-bold fs-4 text-success mb-2">${formatRupiah(totalPrice)}</div>
      <div class="p-3 border rounded-3 text-start small mb-2">
        <div><strong>Bank Tujuan:</strong> ${payment}</div>
        <div><strong>Nomor VA:</strong> <span class="fw-bold">${vaNumber}</span></div>
        <div><strong>Kode Tagihan:</strong> ${invoiceCode}</div>
      </div>
    `;
  }

  bootstrap.Modal.getOrCreateInstance(document.getElementById("paymentModal")).show();
}

/* ==========================================================================
   7. GATEKEEPER ALAMAT PENGIRIMAN & ULASAN PRODUK
   ========================================================================== */
const AuthReviewGate = (() => {
  const KEYS = { address: "sh_shipping_address_v1", reviews: "sh_product_reviews_v1" };
  let pendingAction = null;

  const readJson = (k, fb) => {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  };
  const writeJson = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const getAddress = () => readJson(KEYS.address, null);

  function isReady() {
    const a = getAddress();
    return Boolean(a?.recipient && a?.phone && a?.detail && a?.postal);
  }

  function renderStatus() {
    const statusEl = document.getElementById("accountStatusText");
    const clearBtn = document.getElementById("clearAddressBtn");
    const authorInput = document.getElementById("reviewAuthorInput");
    const a = getAddress();
    const session = typeof NavbarGoogleAuth !== "undefined" ? NavbarGoogleAuth.getSession() : null;

    if (clearBtn) clearBtn.classList.toggle("d-none", !a?.detail);
    if (authorInput && !authorInput.value.trim()) {
      authorInput.value = a?.recipient || session?.name || "";
    }
    if (!statusEl) return;

    if (a?.detail) {
      statusEl.innerHTML = `Penerima: <strong>${escapeHtml(a.recipient)}</strong> (${escapeHtml(a.phone)}) • Kirim ke: ${escapeHtml(a.detail)}`;
    } else if (session?.name) {
      statusEl.innerHTML = `Akun <strong>${escapeHtml(session.name)}</strong> aktif — alamat pengiriman belum diisi.`;
    } else {
      statusEl.textContent = "Alamat pengiriman belum diisi.";
    }
  }

  function openAuthModal(onVerified = null) {
    pendingAction = onVerified;
    const a = getAddress();
    const session = typeof NavbarGoogleAuth !== "undefined" ? NavbarGoogleAuth.getSession() : null;
    const setVal = (id, v) => { const el = document.getElementById(id); if (el && v) el.value = v; };

    if (a) {
      setVal("addrRecipient", a.recipient);
      setVal("addrPhone", a.phone);
      setVal("addrDetail", a.detail);
      setVal("addrPostal", a.postal);
    } else if (session?.name) {
      setVal("addrRecipient", session.name);
    }

    renderStatus();
    const modalEl = document.getElementById("authAddressModal");
    if (modalEl && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function renderReviews() {
    const listEl = document.getElementById("modalReviewList");
    const summaryEl = document.getElementById("modalRatingSummary");
    const avgScoreEl = document.getElementById("mpAvgScore");
    const avgStarsEl = document.getElementById("mpAvgStars");
    if (!listEl || !activeDetailProduct) return;

    const key = String(activeDetailProduct.id);
    const all = readJson(KEYS.reviews, {});
    const rawList = Array.isArray(all[key]) ? all[key] : [];

    if (!rawList.length) {
      if (summaryEl) summaryEl.textContent = "Belum ada rating";
      if (avgScoreEl) avgScoreEl.textContent = "0.0";
      if (avgStarsEl) avgStarsEl.textContent = "☆☆☆☆☆";
      listEl.innerHTML = `<div class="small sh-muted">Jadilah pembeli pertama yang mengulas produk ini.</div>`;
      return;
    }

    const avg = (rawList.reduce((acc, r) => acc + Number(r.rating || 0), 0) / rawList.length).toFixed(1);
    const rounded = Math.round(Number(avg));
    if (summaryEl) summaryEl.textContent = `★ ${avg} (${rawList.length} ulasan)`;
    if (avgScoreEl) avgScoreEl.textContent = avg;
    if (avgStarsEl) avgStarsEl.textContent = "★".repeat(rounded) + "☆".repeat(5 - rounded);

    const filtered = rawList.filter((r) => {
      if (activeReviewFilter === "all") return true;
      if (activeReviewFilter === "comment") return Boolean(r.comment && r.comment.trim().length > 0);
      return Number(r.rating) === Number(activeReviewFilter);
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="small sh-muted">Tidak ada ulasan pada filter ini.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((r) => {
      const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
      return `
        <div class="p-3 rounded-3 border small">
          <div class="d-flex justify-content-between align-items-center">
            <strong>${escapeHtml(r.userName)}</strong>
            <span class="text-warning">${stars}</span>
          </div>
          <p class="mb-1 mt-1">${escapeHtml(r.comment)}</p>
          <div class="d-flex justify-content-between align-items-center sh-muted" style="font-size: 0.75rem;">
            <span>${escapeHtml(r.createdAt)}</span>
            <button type="button" class="btn btn-link btn-sm text-danger p-0" data-del-review="${escapeHtml(r.id)}">Hapus</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function bindEvents() {
    renderStatus();
    document.getElementById("openAuthAddressBtn")?.addEventListener("click", () => openAuthModal(null));

    document.getElementById("clearAddressBtn")?.addEventListener("click", () => {
      localStorage.removeItem(KEYS.address);
      renderStatus();
    });

    document.getElementById("authAddressForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      writeJson(KEYS.address, {
        recipient: document.getElementById("addrRecipient").value.trim(),
        phone: document.getElementById("addrPhone").value.trim(),
        detail: document.getElementById("addrDetail").value.trim(),
        postal: document.getElementById("addrPostal").value.trim()
      });
      renderStatus();
      const modalEl = document.getElementById("authAddressModal");
      if (modalEl && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      if (typeof pendingAction === "function") { const fn = pendingAction; pendingAction = null; fn(); }
    });

    document.getElementById("productDetailModal")?.addEventListener("shown.bs.modal", () => {
      renderStatus();
      renderReviews();
    });

    document.querySelectorAll(".mp-filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeReviewFilter = chip.getAttribute("data-filter-star") || "all";
        document.querySelectorAll(".mp-filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderReviews();
      });
    });

    document.getElementById("modalReviewForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!activeDetailProduct) return;

      const session = typeof NavbarGoogleAuth !== "undefined" ? NavbarGoogleAuth.getSession() : null;
      const userName = (document.getElementById("reviewAuthorInput")?.value || "").trim() || getAddress()?.recipient || session?.name || "Pembeli";
      const key = String(activeDetailProduct.id);
      const rating = Number(document.getElementById("reviewRatingSelect").value || 5);
      const comment = document.getElementById("reviewCommentInput").value.trim();
      if (!comment) return;

      const all = readJson(KEYS.reviews, {});
      const list = Array.isArray(all[key]) ? all[key] : [];
      list.unshift({
        id: `rev_${Date.now()}`, userName, rating, comment,
        createdAt: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
      });
      all[key] = list;
      writeJson(KEYS.reviews, all);
      document.getElementById("reviewCommentInput").value = "";
      renderReviews();
      renderProducts(currentFiltered);
    });

    document.getElementById("modalReviewList")?.addEventListener("click", (e) => {
      const del = e.target.closest("[data-del-review]");
      if (!del || !activeDetailProduct) return;
      const id = del.getAttribute("data-del-review");
      const key = String(activeDetailProduct.id);
      const all = readJson(KEYS.reviews, {});
      const list = Array.isArray(all[key]) ? all[key] : [];
      all[key] = list.filter((r) => r.id !== id);
      writeJson(KEYS.reviews, all);
      renderReviews();
      renderProducts(currentFiltered);
    });

    // Gatekeeper alamat pengiriman untuk tombol keranjang, detail, beli sekarang, dan checkout
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;

      const isCardAdd = btn.classList.contains("js-add-to-cart");
      const isDetailAdd = btn.classList.contains("js-detail-add-cart");
      const isBuyNow = btn.classList.contains("js-detail-buy-now");
      const isCheckout = btn.id === "checkoutBtn";

      if (!isCardAdd && !isDetailAdd && !isBuyNow && !isCheckout) return;

      const runAction = () => {
        if (isCardAdd) {
          addToCart(Number(btn.getAttribute("data-product-id")), 1);
        } else if (isDetailAdd && activeDetailProduct) {
          addToCart(activeDetailProduct.id, activeQty, activeVariant);
          bootstrap.Modal.getInstance(document.getElementById("productDetailModal"))?.hide();
        } else if (isBuyNow && activeDetailProduct) {
          addToCart(activeDetailProduct.id, activeQty, activeVariant);
          bootstrap.Modal.getInstance(document.getElementById("productDetailModal"))?.hide();
          const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
          openPaymentModal(document.getElementById("paymentMethod")?.value || "QRIS Syariah", totalPrice);
        } else if (isCheckout) {
          const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
          if (totalPrice <= 0) return;
          const payment = document.getElementById("paymentMethod").value;
          bootstrap.Offcanvas.getInstance(document.getElementById("cartOffcanvas"))?.hide();
          openPaymentModal(payment, totalPrice);
        }
      };

      if (!isReady()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openAuthModal(runAction);
        return;
      }

      e.preventDefault();
      e.stopImmediatePropagation();
      runAction();
    }, true);
  }

  return { bindEvents, renderStatus };
})();

/* ==========================================================================
   8. NAVBAR GOOGLE LOGIN + INISIAL PROFIL + AUTO-PROMPT DI INDEX.HTML
   ========================================================================== */
const NavbarGoogleAuth = (() => {
  const SESSION_KEY = "sh_google_session_v1";
  const PROMPT_SEEN_KEY = "sh_login_prompt_seen_v1";

  function getInitials(name = "", email = "") {
    const clean = (name || email.split("@")[0] || "U").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function syncAddressRecipient(session) {
    const addrInput = document.getElementById("addrRecipient");
    if (session?.name && addrInput && !addrInput.value.trim()) {
      addrInput.value = session.name;
    }
  }

  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    syncAddressRecipient(user);
    renderNavbar();
    AuthReviewGate.renderStatus();
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    renderNavbar();
    AuthReviewGate.renderStatus();
  }

  function renderNavbar() {
    const loginBtn = document.getElementById("navGoogleLoginBtn");
    const dropdown = document.getElementById("navAccountDropdown");
    const initialsEl = document.getElementById("navAccountInitials");
    const nameEl = document.getElementById("navAccountName");
    const dropNameEl = document.getElementById("navDropdownName");
    const dropEmailEl = document.getElementById("navDropdownEmail");
    const session = getSession();

    if (session?.email) {
      loginBtn?.classList.add("d-none");
      dropdown?.classList.remove("d-none");
      const initials = getInitials(session.name, session.email);
      if (initialsEl) initialsEl.textContent = initials;
      if (nameEl) nameEl.textContent = session.name || session.email;
      if (dropNameEl) dropNameEl.textContent = session.name || "Pengguna";
      if (dropEmailEl) dropEmailEl.textContent = session.email;
      syncAddressRecipient(session);
    } else {
      dropdown?.classList.add("d-none");
      loginBtn?.classList.remove("d-none");
    }
  }

  function openModal() {
    const modalEl = document.getElementById("googleLoginModal");
    if (!modalEl || !window.bootstrap) return;
    const session = getSession();
    const nameInput = document.getElementById("googleFullNameInput");
    const emailInput = document.getElementById("googleEmailInput");
    if (session && nameInput && emailInput) {
      nameInput.value = session.name || "";
      emailInput.value = session.email || "";
    }
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function isHomePage() {
    const path = window.location.pathname.toLowerCase();
    return path === "/" || path.endsWith("/index.html") || path === "index.html";
  }

  function init() {
    renderNavbar();

    const modalEl = document.getElementById("googleLoginModal");
    document.getElementById("navGoogleLoginBtn")?.addEventListener("click", openModal);
    document.getElementById("navSwitchAccountBtn")?.addEventListener("click", openModal);
    document.getElementById("navLogoutBtn")?.addEventListener("click", clearSession);

    modalEl?.addEventListener("hidden.bs.modal", () => {
      sessionStorage.setItem(PROMPT_SEEN_KEY, "1");
    });

    document.getElementById("googleModalForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("googleFullNameInput")?.value || "").trim();
      const email = (document.getElementById("googleEmailInput")?.value || "").trim().toLowerCase();
      if (!email || !email.includes("@")) return;

      const finalName =
        name ||
        email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());

      setSession({ provider: "google-local", name: finalName, email });
      sessionStorage.setItem(PROMPT_SEEN_KEY, "1");
      if (modalEl && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    });

    if (isHomePage() && !getSession()?.email && !sessionStorage.getItem(PROMPT_SEEN_KEY)) {
      setTimeout(openModal, 450);
    }
  }

  return { init, getSession, setSession, clearSession, renderNavbar, openModal };
})();

/* ==========================================================================
   9. INISIALISASI HALAMAN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  updateCartUI();

  document.getElementById("searchInput")?.addEventListener("input", filterProducts);
  document.getElementById("categoryFilter")?.addEventListener("change", filterProducts);

  document.getElementById("consultForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("consultName").value;
    const box = document.getElementById("consultResponse");
    box.classList.remove("d-none");
    box.innerHTML = `<strong>Terima kasih, ${escapeHtml(name)}!</strong> Pertanyaan Anda tercatat untuk tim kurasi kami.untuk feedback akan di jawab oleh CS/Admin kami secepatnya,Jika tidak ada balasan mohon hubungi media sosial kami!`;
    e.target.reset();
  });

  document.getElementById("umkmForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Pengajuan kemitraan UMKM / jasa landing page berhasil dikirim. anda akan di hubungi oleh tim kami,pantau terus Whatsapp nya,Jika tidak ada balasan mohon hubungi media sosial kami!");
    bootstrap.Modal.getInstance(document.getElementById("umkmModal"))?.hide();
    e.target.reset();
  });

  document.getElementById("confirmPaymentBtn")?.addEventListener("click", () => {
    if (!pendingOrder) return;
    alert(`Pembayaran ${pendingOrder.payment} untuk tagihan ${pendingOrder.invoiceCode} sebesar ${formatRupiah(pendingOrder.totalPrice)} telah dikonfirmasi! Terima kasih telah berbelanja di platform kami,di tunggu pesanan nya yak...,jangan lupa kasih ratting terbaik nya!`);
    pendingOrder = null;
    cart = [];
    updateCartUI();
    bootstrap.Modal.getInstance(document.getElementById("paymentModal"))?.hide();
  });

  const filterButtons = document.querySelectorAll(".partner-filter-btn");
  const partnerItems = document.querySelectorAll("[data-partner-category]");
  if (filterButtons.length && partnerItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-partner-filter");
        filterButtons.forEach((b) => { b.classList.remove("active", "btn-success"); b.classList.add("btn-outline-secondary"); });
        btn.classList.add("active", "btn-success");
        btn.classList.remove("btn-outline-secondary");
        partnerItems.forEach((item) => item.classList.toggle("d-none", !(selected === "all" || item.getAttribute("data-partner-category") === selected)));
      });
    });
  }

  const section = document.querySelector("#meet-our-team");
  const cards = document.querySelectorAll("[data-team-card]");
  if (section && cards.length) {
    cards.forEach((card, i) => card.style.setProperty("--team-delay", `${i * 90}ms`));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
      cards.forEach((c) => c.classList.add("is-revealed"));
    } else {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          section.classList.add("is-visible");
          cards.forEach((c) => c.classList.add("is-revealed"));
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.16, rootMargin: "0px 0px -40px 0px" });
      obs.observe(section);
    }
  }

  NavbarGoogleAuth.init();
  AuthReviewGate.bindEvents();
});