// ==========================================================================
// Script Global: Menu Mobile Responsive, Animasi Tombol & Utilitas Salin Email
// ==========================================================================

if (new URLSearchParams(window.location.search).get("theme") === "light") {
  document.documentElement.setAttribute("data-theme", "light");
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCopyEmail();
  initButtonFeedback();
});

function initMobileNav() {
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu saat salah satu tautan diklik di layar kecil
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Tutup menu jika pengguna menekan tombol Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initCopyEmail() {
  const copyBtn = document.querySelector("[data-copy-email]");
  const feedback = document.querySelector("[data-copy-feedback]");

  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-copy-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      if (feedback) {
        feedback.textContent = "Email berhasil disalin ke clipboard.";
      }
    } catch {
      if (feedback) {
        feedback.textContent = `Salin manual alamat ini: ${email}`;
      }
    }
  });
}

function initButtonFeedback() {
  const buttons = document.querySelectorAll(".btn, .dpad-btn, .nav-toggle");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Restart animasi klik jika tombol ditekan berulang kali dengan cepat
      btn.classList.remove("is-clicked");
      void btn.offsetWidth;
      btn.classList.add("is-clicked");
    });

    btn.addEventListener("animationend", () => {
      btn.classList.remove("is-clicked");
    });
  });
}
