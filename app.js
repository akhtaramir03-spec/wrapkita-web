const WRAPS = [
  {
    id: "wrap-ayam",
    name: "Wrap Ayam Panggang",
    badge: "Paling Laris",
    price: 12.9,
    image: "assets/wrap-ayam.jpg",
    desc: "Isi dada ayam panggang berempah 12 jam, salad segar, tomato, bawang merah & sos bawang putih berkrim dalam tortilla bakar rangup."
  },
  {
    id: "wrap-daging",
    name: "Wrap Daging Perap",
    badge: "Pilihan Chef",
    price: 14.9,
    image: "assets/wrap-daging.jpg",
    desc: "Hirisan daging lembu perap lada hitam & herba, keju cheddar cair, bawang karamel dan sos BBQ smokey."
  },
  {
    id: "wrap-campur",
    name: "Wrap Ayam Campur Daging",
    badge: "Kombo Padu",
    price: 16.9,
    image: "assets/wrap-campur.jpg",
    desc: "Gabungan berganda ayam panggang & daging perap berjus, keju meleleh, sayur rangup dan duo sos istimewa."
  }
];

const ADDONS = [
  {
    id: "addon-fries",
    name: "Kentang French Fries",
    emoji: "🍟",
    price: 5.9,
    desc: "Kentang goreng keemasan rangup di luar, lembut di dalam dengan taburan garam laut."
  },
  {
    id: "addon-curly",
    name: "Curly French Fries",
    emoji: "🌀",
    price: 6.9,
    desc: "Kentang kerinting berempah paprika & bawang putih, digoreng rangup setiap pesanan."
  },
  {
    id: "addon-coleslaw",
    name: "Coleslaw Segar",
    emoji: "🥗",
    price: 4.9,
    desc: "Hirisan kubis ungu, kubis hijau dan lobak merah digaul sos berkrim manis masam."
  },
  {
    id: "addon-smash",
    name: "Mashed Potato (Potato Smash)",
    emoji: "🥔",
    price: 5.9,
    desc: "Kentang lenyek berkrim mentega disiram kuah lada hitam pekat panas-panas."
  }
];

const DRINKS = [
  { id: "drink-coke", name: "Coca-Cola (Coke)", category: "soda", categoryLabel: "Air Bergas", emoji: "🥤", color: "#d62828", price: 3.5 },
  { id: "drink-fanta", name: "Fanta Oren / Strawberi", category: "soda", categoryLabel: "Air Bergas", emoji: "🍊", color: "#f77f00", price: 3.5 },
  { id: "drink-sprite", name: "Sprite Limau", category: "soda", categoryLabel: "Air Bergas", emoji: "🍋", color: "#2b9348", price: 3.5 },
  { id: "drink-100plus", name: "100Plus Isotonik", category: "fresh", categoryLabel: "Isotonik", emoji: "⚡", color: "#0077b6", price: 3.5 },
  { id: "drink-teh-limau", name: "Teh O Ais Limau", category: "tea", categoryLabel: "Teh & Coklat", emoji: "🍹", color: "#bc6c25", price: 4.0 },
  { id: "drink-milo", name: "Milo Ais Kaw", category: "tea", categoryLabel: "Teh & Coklat", emoji: "🍫", color: "#1b4332", price: 4.9 },
  { id: "drink-lemon-tea", name: "Ice Lemon Tea", category: "tea", categoryLabel: "Teh & Coklat", emoji: "🧊", color: "#ca6702", price: 4.5 },
  { id: "drink-mineral", name: "Air Mineral Sejuk", category: "fresh", categoryLabel: "Air Segar", emoji: "💧", color: "#48cae4", price: 2.5 }
];

const SAUCES = ["Sos Bawang Putih (Signature)", "Sos BBQ Smokey", "Sos Pedas Berapi", "Sos Keju Meleleh"];
const SIZES = [
  { label: "Regular", extra: 0 },
  { label: "Jumbo (+RM4.00)", extra: 4 }
];

let cart = JSON.parse(localStorage.getItem("wrapkita_cart") || "[]");
let activeDrinkCategory = "all";

const formatRM = (val) => `RM ${Number(val).toFixed(2)}`;

function saveCart() {
  localStorage.setItem("wrapkita_cart", JSON.stringify(cart));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function renderWraps() {
  const grid = document.getElementById("wrapGrid");
  grid.innerHTML = WRAPS.map((w) => `
    <article class="menu-card">
      <div class="card-media">
        <img src="${w.image}" alt="${w.name}" loading="lazy" />
        <span class="badge-tag">${w.badge}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${w.name}</h3>
          <span class="price-tag">${formatRM(w.price)}</span>
        </div>
        <p class="card-desc">${w.desc}</p>
        <div class="card-options">
          <div>
            <label for="size-${w.id}">Saiz Wrap</label>
            <select id="size-${w.id}">
              ${SIZES.map((s, idx) => `<option value="${idx}">${s.label}</option>`).join("")}
            </select>
          </div>
          <div>
            <label for="sauce-${w.id}">Pilihan Sos</label>
            <select id="sauce-${w.id}">
              ${SAUCES.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
        </div>
        <button class="btn btn-primary btn-full" type="button" onclick="addWrapToCart('${w.id}')">
          + Tambah ke Troli
        </button>
      </div>
    </article>
  `).join("");
}

function renderAddons() {
  const grid = document.getElementById("addonGrid");
  grid.innerHTML = ADDONS.map((a) => `
    <article class="addon-card">
      <div>
        <div class="addon-emoji" aria-hidden="true">${a.emoji}</div>
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
      </div>
      <div class="addon-footer">
        <span class="price-tag">${formatRM(a.price)}</span>
        <button class="btn btn-primary btn-sm" type="button" onclick="addSimpleToCart('${a.id}', 'addon')">
          + Tambah
        </button>
      </div>
    </article>
  `).join("");
}

function renderDrinks() {
  const grid = document.getElementById("drinkGrid");
  const filtered = activeDrinkCategory === "all"
    ? DRINKS
    : DRINKS.filter((d) => d.category === activeDrinkCategory);

  grid.innerHTML = filtered.map((d) => `
    <article class="drink-card">
      <div class="drink-top">
        <div class="drink-swatch" style="background: ${d.color}" aria-hidden="true">${d.emoji}</div>
        <div>
          <h3>${d.name}</h3>
          <span class="drink-cat">${d.categoryLabel}</span>
        </div>
      </div>
      <div class="addon-footer">
        <span class="price-tag">${formatRM(d.price)}</span>
        <button class="btn btn-outline btn-sm" type="button" onclick="addSimpleToCart('${d.id}', 'drink')">
          + Tambah
        </button>
      </div>
    </article>
  `).join("");
}

window.addWrapToCart = function (wrapId) {
  const wrap = WRAPS.find((w) => w.id === wrapId);
  if (!wrap) return;
  const sizeIdx = Number(document.getElementById(`size-${wrapId}`).value || 0);
  const sauce = document.getElementById(`sauce-${wrapId}`).value;
  const size = SIZES[sizeIdx] || SIZES[0];
  const unitPrice = wrap.price + size.extra;
  const key = `${wrap.id}|${size.label}|${sauce}`;

  addItemToCart({
    key,
    id: wrap.id,
    name: wrap.name,
    meta: `${size.label.replace(" (+RM4.00)", "")} • ${sauce}`,
    price: unitPrice
  });
};

window.addSimpleToCart = function (itemId, type) {
  const source = type === "addon" ? ADDONS : DRINKS;
  const item = source.find((x) => x.id === itemId);
  if (!item) return;

  addItemToCart({
    key: item.id,
    id: item.id,
    name: item.name,
    meta: type === "addon" ? "Add-On" : "Minuman Sejuk",
    price: item.price
  });
};

function addItemToCart(newItem) {
  const existing = cart.find((c) => c.key === newItem.key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...newItem, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`${newItem.name} ditambah ke troli!`);
}

window.updateQty = function (key, delta) {
  const idx = cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
};

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const packaging = cart.length > 0 ? 1.0 : 0.0;
  const total = subtotal + packaging;
  return { subtotal, packaging, total };
}

function renderCartItemList(container) {
  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state">Troli anda masih kosong. Sila pilih wrap, add-on atau minuman di atas.</div>`;
    return;
  }

  container.innerHTML = cart.map((item) => `
    <div class="cart-item-row">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <small>${item.meta} • ${formatRM(item.price)}</small>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" type="button" aria-label="Kurangkan" onclick="updateQty('${item.key.replace(/'/g, "\\'")}', -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" type="button" aria-label="Tambahkan" onclick="updateQty('${item.key.replace(/'/g, "\\'")}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = count;

  renderCartItemList(document.getElementById("checkoutItems"));
  renderCartItemList(document.getElementById("drawerItems"));

  const { subtotal, packaging, total } = calculateTotals();
  document.getElementById("subtotalText").textContent = formatRM(subtotal);
  document.getElementById("packagingText").textContent = formatRM(packaging);
  document.getElementById("totalText").textContent = formatRM(total);
  document.getElementById("drawerTotal").textContent = formatRM(total);
  document.getElementById("payBtnAmount").textContent = formatRM(total);
}

function setupUIEvents() {
  // Mobile nav
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Drink filters
  document.getElementById("drinkFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeDrinkCategory = btn.dataset.category;
    renderDrinks();
  });

  // Drawer open/close
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const openDrawer = () => {
    drawer.hidden = false;
    backdrop.hidden = false;
  };
  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
  };
  document.getElementById("openCartBtn").addEventListener("click", openDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.getElementById("goToPaymentBtn").addEventListener("click", closeDrawer);

  // Clear cart
  document.getElementById("clearCartBtn").addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
    showToast("Troli telah dikosongkan.");
  });

  // Order type address toggle
  const orderType = document.getElementById("orderType");
  const addressGroup = document.getElementById("addressGroup");
  orderType.addEventListener("change", () => {
    addressGroup.hidden = orderType.value !== "delivery";
  });

  // Payment method toggle (TnG / FPX)
  const methodCards = document.querySelectorAll(".method-card");
  const tngPanel = document.getElementById("tngPanel");
  const fpxPanel = document.getElementById("fpxPanel");
  methodCards.forEach((card) => {
    card.addEventListener("click", () => {
      methodCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      const method = card.dataset.method;
      tngPanel.hidden = method !== "tng";
      fpxPanel.hidden = method !== "fpx";
    });
  });

  // Payment form submit
  document.getElementById("paymentForm").addEventListener("submit", handleCheckoutSubmit);

  // Close receipt
  document.getElementById("closeReceiptBtn").addEventListener("click", () => {
    document.getElementById("receiptModal").hidden = true;
  });
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();
  const errorBox = document.getElementById("formError");
  errorBox.hidden = true;

  if (cart.length === 0) {
    errorBox.textContent = "Sila masukkan sekurang-kurangnya satu makanan atau minuman ke dalam troli.";
    errorBox.hidden = false;
    return;
  }

  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const orderType = document.getElementById("orderType").value;
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
  const fpxBank = document.getElementById("fpxBank").value;

  if (!customerName || !customerPhone) {
    errorBox.textContent = "Sila lengkapkan Nama Penuh dan No. Telefon anda.";
    errorBox.hidden = false;
    return;
  }

  if (orderType === "delivery" && !customerAddress) {
    errorBox.textContent = "Sila masukkan alamat penghantaran anda.";
    errorBox.hidden = false;
    return;
  }

  if (paymentMethod === "fpx" && !fpxBank) {
    errorBox.textContent = "Sila pilih bank anda untuk pembayaran FPX.";
    errorBox.hidden = false;
    return;
  }

  const { subtotal, packaging, total } = calculateTotals();
  const payBtn = document.getElementById("payNowBtn");
  payBtn.disabled = true;
  payBtn.textContent = "Memproses Pembayaran...";

  const payload = {
    customerName,
    customerPhone,
    orderType,
    customerAddress: orderType === "delivery" ? customerAddress : null,
    paymentMethod,
    fpxBank: paymentMethod === "fpx" ? fpxBank : null,
    items: cart,
    subtotal,
    packagingFee: packaging,
    totalAmount: total
  };

  let orderCode = `WK-${Math.floor(100000 + Math.random() * 900000)}`;
  let savedToDb = false;

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.orderCode) orderCode = data.orderCode;
      savedToDb = Boolean(data.persisted);
    }
  } catch {
    // Fallback gracefully when opened statically without Cloudflare Pages Functions
  }

  const methodDisplay = paymentMethod === "tng"
    ? "Touch 'n Go eWallet"
    : `FPX Online Banking (${fpxBank})`;

  document.getElementById("receiptDetails").innerHTML = `
    <div><strong>No. Pesanan:</strong> ${orderCode}</div>
    <div><strong>Nama:</strong> ${customerName}</div>
    <div><strong>Kaedah Bayaran:</strong> ${methodDisplay}</div>
    <div><strong>Jumlah Dibayar:</strong> ${formatRM(total)}</div>
    <div><strong>Status:</strong> Disahkan ${savedToDb ? "(Direkod dalam Neon DB)" : "(Mod Pratonton Tempatan)"}</div>
  `;

  document.getElementById("receiptModal").hidden = false;
  cart = [];
  saveCart();
  renderCart();
  e.target.reset();
  document.getElementById("addressGroup").hidden = true;
  payBtn.disabled = false;
  payBtn.innerHTML = `Bayar Sekarang • <span id="payBtnAmount">${formatRM(0)}</span>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderWraps();
  renderAddons();
  renderDrinks();
  renderCart();
  setupUIEvents();
});
