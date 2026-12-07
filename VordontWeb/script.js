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
