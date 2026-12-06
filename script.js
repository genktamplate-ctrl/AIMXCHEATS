// --- 1. FIREBASE CONFIG (UDAH DIISI PUNYA LO) ---
const firebaseConfig = {
  apiKey: "AIzaSyDkvUTsRLnx0J3TCi-S6HgKjVGUZ7nWsU0",
  authDomain: "aimxcheats-store.firebaseapp.com",
  projectId: "aimxcheats-store",
  storageBucket: "aimxcheats-store.firebasestorage.app",
  messagingSenderId: "713751273321",
  appId: "1:713751273321:web:350c59438ef844ca6c27f8",
  measurementId: "G-ZM9B6ZQC31"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

// --- DATA PRODUK ---
const products = [
  {
    id: "aimbot",
    category: "AIMBOT",
    name: "AIMBOT ONLY",
    desc: "Akses AIMBOT ONLY. Fitur ringan, cocok untuk daily use. Pilih durasi sesuai kebutuhan.",
    variants: [
      { name: "1 Hari", price: 2000 },
      { name: "3 Hari", price: 10000 },
      { name: "7 Hari", price: 30000 },
      { name: "28 Hari", price: 50000 },
      { name: "30 Hari", price: 75000 },
      { name: "Lifetime", price: 100000 },
      { name: "Lifetime (2 Device)", price: 150000 },
    ],
  },
  {
    id: "esp",
    category: "ESP",
    name: "ESP ONLY",
    desc: "Akses ESP ONLY. Fitur lengkap, support langsung dari admin. Pilih durasi sesuai kebutuhan.",
    variants: [
      { name: "1 Hari", price: 3000 },
      { name: "3 Hari", price: 5000 },
      { name: "7 Hari", price: 15000 },
      { name: "28 Hari", price: 40000 },
      { name: "30 Hari", price: 65000 },
      { name: "Lifetime", price: 90000 },
      { name: "Lifetime (2 Device)", price: 100000 },
    ],
  },
  {
    id: "Remote Panel",
    category: "REMOTE PANEL",
    name: "REMOTE PANEL",
    desc: "Kebutuhan untuk PC yang bisa mempermudah Aim Ke Kepala, Dengan Akses melalui IPV4",
    variants: [
      { name: "1 Hari", price: 10000 },
      { name: "3 Hari", price: 25000 },
      { name: "7 Hari", price: 35000 },
      { name: "28 Hari", price: 75000 },
      { name: "30 Hari", price: 95000 },
      { name: "Lifetime", price: 160000 },
      { name: "Lifetime (2 Device)", price: 200000 },
    ],
  },
];

let cart = [];
let activeFilter = "all";
let currentOrderText = "";
let currentTotalPrice = 0;

const DISCORD_INVITE = "https://discord.gg/EpbAd7Wxm";
const WA_NUMBER = "6282299935034";

const formatIDR = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);

// --- LIQUID GLASS TOAST NOTIFICATION ---
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast-glass ${type}`;

  let icon = "";
  if (type === "success") {
    icon = `<svg class="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
  } else if (type === "error") {
    icon = `<svg class="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;
  } else {
    icon = `<svg class="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
  }

  toast.innerHTML = `${icon} <span class="font-semibold text-sm leading-tight">${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideOutRight 0.4s forwards";
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// --- AUTH LOGIC (FIREBASE GOOGLE SIGN-IN) ---
function checkAuth() {
  auth.onAuthStateChanged((user) => {
    const authScreen = document.getElementById("auth-screen");
    const navUserInfo = document.getElementById("nav-user-info");
    const navLogoutBtn = document.getElementById("nav-logout-btn");

    if (user) {
      // Kalau user udah login
      authScreen.classList.add("hidden");
      authScreen.classList.remove("flex");

      // Ambil nama dari Google, kalau gak ada pake email
      const name = user.displayName || user.email.split("@")[0];
      navUserInfo.innerText = `Halo, ${name}`;
      navUserInfo.classList.remove("hidden");
      navLogoutBtn.classList.remove("hidden");
    } else {
      // Kalau belum login
      authScreen.classList.remove("hidden");
      authScreen.classList.add("flex");

      navUserInfo.classList.add("hidden");
      navLogoutBtn.classList.add("hidden");
    }
  });
}

async function signInWithGoogle() {
  const btn = document.getElementById("btn-google-login");
  
  if(btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Menghubungkan...`;
      btn.disabled = true;

      try {
        await auth.signInWithPopup(provider);
        showToast("Berhasil masuk!", "success");
      } catch (error) {
        showToast(error.message, "error");
      } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }
  }
}

// --- LOGOUT LOGIC ---
function openLogoutModal() {
  const modal = document.getElementById("logout-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeLogoutModal() {
  const modal = document.getElementById("logout-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

async function confirmLogout() {
  try {
    await auth.signOut();
    showToast("Berhasil logout. Sampai jumpa!", "info");
    closeLogoutModal();
  } catch (error) {
    showToast("Gagal logout: " + error.message, "error");
  }
}

// --- CART LOGIC ---
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const filtered = products.filter(
    (p) => activeFilter === "all" || p.category === activeFilter,
  );
  document.getElementById("product-total").innerText =
    `${filtered.length} produk`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-500">Tidak ada produk di kategori ini.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const options = p.variants
        .map(
          (v, index) =>
            `<option value="${index}">${v.name} - Rp ${v.price.toLocaleString("id-ID")}</option>`,
        )
        .join("");
      const minPrice = p.variants[0].price;

      return `
        <div class="bg-[#121212] border border-gray-800 rounded-2xl overflow-hidden flex flex-col group hover:border-gray-600 transition">
            <div class="h-48 bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
                <svg width="80" height="80" viewBox="0 0 100 100" fill="white" class="opacity-10 group-hover:opacity-20 group-hover:scale-110 transition duration-500">
                    <path d="M50 0 L100 100 L60 80 L70 100 L50 80 L30 100 L40 80 L0 100 Z" />
                </svg>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <span class="text-[10px] font-bold tracking-wider border border-gray-700 px-2 py-1 rounded-full text-gray-400 uppercase">${p.category}</span>
                    <h3 class="text-xl font-black mt-3 mb-2">${p.name}</h3>
                    <p class="text-xs text-gray-400 leading-relaxed mb-6">${p.desc}</p>
                </div>
                <div>
                    <select id="variant-${p.id}" class="custom-select w-full bg-[#0a0a0a] border border-gray-700 text-sm rounded-lg px-4 py-3 mb-4 outline-none focus:border-white transition" onchange="updatePriceDisplay('${p.id}', this.value)">
                        ${options}
                    </select>
                    <div class="flex justify-between items-center">
                        <div>
                            <span class="text-[10px] text-gray-500 block mb-0.5">mulai</span>
                            <span class="text-lg font-bold" id="price-${p.id}">Rp ${minPrice.toLocaleString("id-ID")}</span>
                        </div>
                        <button onclick="addToCart('${p.id}', this)" class="btn-add bg-white text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-all duration-200">Tambah</button>
                    </div>
                </div>
            </div>
        </div>
        `;
    })
    .join("");
}

function updatePriceDisplay(productId, variantIndex) {
  const product = products.find((p) => p.id === productId);
  const price = product.variants[variantIndex].price;
  document.getElementById(`price-${productId}`).innerText =
    `Rp ${price.toLocaleString("id-ID")}`;
}

function filterProducts(filter) {
  activeFilter = filter;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    if (btn.dataset.filter === filter) {
      btn.className =
        "filter-btn bg-white text-black px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap";
    } else {
      btn.className =
        "filter-btn bg-[#1a1a1a] border border-gray-700 text-white px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap hover:border-gray-500 transition";
    }
  });
  renderProducts();
}

function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("hidden");
}

// --- FUNGSI ADD TO CART DENGAN ANIMASI ---
function addToCart(productId, btnElement) {
  const product = products.find((p) => p.id === productId);
  const selectEl = document.getElementById(`variant-${productId}`);
  const selectedVariant = product.variants[parseInt(selectEl.value)];

  const existingItem = cart.find(
    (item) =>
      item.productId === productId && item.variantName === selectedVariant.name,
  );

  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({
      id: Date.now().toString(),
      productId: productId,
      name: product.name,
      variantName: selectedVariant.name,
      price: selectedVariant.price,
      qty: 1,
    });
  }
  updateCartUI();

  // --- EFEK MODERN PADA TOMBOL ---
  if (btnElement) {
    const originalText = btnElement.innerText;

    btnElement.innerHTML = `<svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Ditambah`;
    btnElement.classList.add("success");

    setTimeout(() => {
      btnElement.innerText = originalText;
      btnElement.classList.remove("success");
    }, 1200);
  }
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.innerText = totalQty;

  countEl.classList.add("cart-pop");
  setTimeout(() => countEl.classList.remove("cart-pop"), 400);

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="text-center text-gray-500 mt-10">Keranjang masih kosong.</p>`;
  } else {
    itemsEl.innerHTML = cart
      .map(
        (item) => `
            <div class="flex items-center justify-between border-b border-gray-800 pb-4">
                <div>
                    <h4 class="font-bold text-sm">${item.name}</h4>
                    <p class="text-xs text-gray-400">${item.variantName} (x${item.qty})</p>
                    <p class="text-sm font-semibold mt-1 text-blue-400">${formatIDR(item.price * item.qty)}</p>
                </div>
                <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-400 p-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.innerText = formatIDR(total);
}

function checkout() {
  if (cart.length === 0)
    return showToast("Keranjang lo masih kosong, gng.", "error");

  currentOrderText = "Halo Admin AIMxCHEATS, saya mau pesan:\n\n";
  cart.forEach((item, index) => {
    currentOrderText += `${index + 1}. ${item.name} - ${item.variantName} (${item.qty}x) = ${formatIDR(item.price * item.qty)}\n`;
  });

  currentTotalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  currentOrderText += `\n*Total: ${formatIDR(currentTotalPrice)}*\n\nIni bukti tranfernya, wait bro\nReq User+Pass: `;

  document.getElementById("modal-total").innerText =
    formatIDR(currentTotalPrice);

  toggleCart();
  document.getElementById("payment-modal").classList.add("active");
}

function closePaymentModal() {
  document.getElementById("payment-modal").classList.remove("active");
}

function sendToDiscord() {
  navigator.clipboard
    .writeText(currentOrderText)
    .then(() => {
      showToast(
        "Pesanan berhasil di-copy ke clipboard! Lanjut ke Discord...",
        "success",
      );
      window.open(DISCORD_INVITE, "_blank");
      closePaymentModal();
      clearCart();
    })
    .catch((err) => {
      showToast("Gagal copy text. Silakan screenshot pesanan ini.", "error");
    });
}

function sendToWhatsApp() {
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(currentOrderText)}`;
  window.open(waUrl, "_blank");
  closePaymentModal();
  clearCart();
}

function clearCart() {
  cart = [];
  updateCartUI();
}

// --- CONTACT LOGIC ---
function contactDiscord() {
  window.open(DISCORD_INVITE, "_blank");
}

function contactWhatsApp() {
  const text = encodeURIComponent(
    "Halo Admin AIMxCHEATS, saya mau tanya-tanya soal produk.",
  );
  window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
}

// --- CUSTOM CURSOR JS ---
const cursor = document.getElementById("custom-cursor");
const cursorDot = document.getElementById("custom-cursor-dot");
let mouseX = 0,
  mouseY = 0;
let cursorX = 0,
  cursorY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + "px";
  cursorDot.style.top = mouseY + "px";
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;
  cursor.style.left = cursorX + "px";
  cursor.style.top = cursorY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

const interactiveElements = document.querySelectorAll(
  "a, button, select, input",
);
interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("hovering"));
});

// --- ANTI-INSPECT PROTECTION ---
document.addEventListener("contextmenu", (event) => event.preventDefault());

document.onkeydown = function (e) {
  if (e.keyCode == 123) return false;
  if (
    e.ctrlKey &&
    e.shiftKey &&
    (e.keyCode == "I".charCodeAt(0) ||
      e.keyCode == "C".charCodeAt(0) ||
      e.keyCode == "J".charCodeAt(0))
  )
    return false;
  if (e.ctrlKey && e.keyCode == "U".charCodeAt(0)) return false;
};

// --- INIT ---
renderProducts();
checkAuth();