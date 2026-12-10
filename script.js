const copyButton = document.getElementById("copyIp");
const serverIp = document.getElementById("serverIp");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

if (copyButton && serverIp && toast) copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(serverIp.textContent.trim());
    toast.textContent = "IP adresi kopyalandı!";
  } catch {
    toast.textContent = "Kopyalama desteklenmiyor. IP: " + serverIp.textContent.trim();
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
});

if (menuToggle && navLinks) menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

if (navLinks && menuToggle) navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Sunucu IP'sini, Discord davetini ve gerçek çevrimiçi oyuncu bilgisini
// kendi sunucu bilgilerinle daha sonra güncelleyeceğiz.

document.querySelectorAll("[data-demo-submit]").forEach(button => button.addEventListener("click", () => alert("Form taslak olarak hazır. Gerçek gönderim sistemi sonraki aşamada eklenecek.")));

// Demo-only store checkout. Real payments and redeem validation require a server backend.
(() => {
  const overlay = document.getElementById('purchaseOverlay');
  if (!overlay) return;
  const paymentStep = document.getElementById('paymentStep');
  const successStep = document.getElementById('successStep');
  const orderProduct = document.getElementById('orderProduct');
  const orderPrice = document.getElementById('orderPrice');
  const redeemCode = document.getElementById('redeemCode');
  let selectedProduct = '';
  let selectedPrice = 0;
  const STORAGE_KEY = 'vordontnw_demo_orders_v1';
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  function getOrders() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  }

  function createUniqueCode() {
    const existing = new Set(getOrders().map(order => order.code));
    let code;
    do {
      const bytes = new Uint8Array(16);
      if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
      else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
      code = Array.from(bytes, byte => alphabet[byte % alphabet.length]).join('');
    } while (existing.has(code));
    return code;
  }

  function closeDialog() { overlay.hidden = true; }
  document.querySelectorAll('.buy-button').forEach(button => button.addEventListener('click', () => {
    selectedProduct = button.dataset.product;
    selectedPrice = Number(button.dataset.price);
    orderProduct.textContent = selectedProduct;
    orderPrice.textContent = `${selectedPrice}₺`;
    paymentStep.hidden = false;
    successStep.hidden = true;
    overlay.hidden = false;
  }));
  document.getElementById('closePurchase').addEventListener('click', closeDialog);
  document.getElementById('cancelPayment').addEventListener('click', closeDialog);
  overlay.addEventListener('click', event => { if (event.target === overlay) closeDialog(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !overlay.hidden) closeDialog(); });

  document.getElementById('approvePayment').addEventListener('click', () => {
    const code = createUniqueCode();
    const orders = getOrders();
    orders.push({ product: selectedProduct, price: selectedPrice, code, status: 'unused-demo', createdAt: new Date().toISOString() });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(orders)); }
    catch { /* The displayed demo code still works for this open dialog. */ }
    redeemCode.textContent = code;
    paymentStep.hidden = true;
    successStep.hidden = false;
  });

  document.getElementById('copyCode').addEventListener('click', async () => {
    const button = document.getElementById('copyCode');
    try {
      await navigator.clipboard.writeText(redeemCode.textContent);
      button.innerHTML = 'Kopyalandı <span>✓</span>';
    } catch {
      button.textContent = 'Kodu yukarıdan seçip kopyalayabilirsin';
    }
  });
  document.getElementById('finishPurchase').addEventListener('click', closeDialog);
})();
