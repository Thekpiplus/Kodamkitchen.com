(function () {
  const CONSENT_KEY = "kodam-cookie-consent";

  function getConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (_) {}
  }

  function updateConsent(granted) {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("consent", "update", {
      ad_storage: granted ? "granted" : "denied",
      analytics_storage: granted ? "granted" : "denied",
      ad_user_data: granted ? "granted" : "denied",
      ad_personalization: granted ? "granted" : "denied",
    });
  }

  function applyConsent(value) {
    updateConsent(value === "all");
  }

  function bannerHtml() {
    return (
      '<div id="cookie-banner" role="dialog" aria-modal="true" aria-labelledby="cookie-banner-title" hidden>' +
      '<div class="cookie-banner-panel">' +
      '<p id="cookie-banner-title" class="cookie-banner-title" data-i18n="cookie_title">เราใช้คุกกี้</p>' +
      '<p class="cookie-banner-text" data-i18n="cookie_text">เว็บไซต์ใช้คุกกี้ที่จำเป็นเพื่อจดจำภาษา และใช้คุกกี้วิเคราะห์ผ่าน Google Tag Manager เมื่อคุณยินยอม</p>' +
      '<p class="cookie-banner-links">' +
      '<a href="privacy.html" data-i18n="cookie_policy">นโยบายความเป็นส่วนตัว</a>' +
      "</p>" +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="cookie-btn cookie-btn-ghost" data-cookie="necessary" data-i18n="cookie_necessary">เฉพาะที่จำเป็น</button>' +
      '<button type="button" class="cookie-btn cookie-btn-primary" data-cookie="all" data-i18n="cookie_accept">ยอมรับทั้งหมด</button>' +
      "</div></div></div>"
    );
  }

  function ensureStyles() {
    if (document.getElementById("cookie-banner-style")) return;
    const style = document.createElement("style");
    style.id = "cookie-banner-style";
    style.textContent =
      "#cookie-banner{position:fixed;inset:auto 0 0 0;z-index:60;padding:1rem;}" +
      "#cookie-banner[hidden]{display:none!important;}" +
      ".cookie-banner-panel{max-width:56rem;margin:0 auto;background:#111;color:#fff;border:1px solid rgba(255,255,255,.12);box-shadow:0 18px 50px rgba(0,0,0,.28);padding:1.15rem 1.25rem 1.25rem;}" +
      ".cookie-banner-title{margin:0;font-size:1.05rem;font-weight:600;color:#ffd915;}" +
      ".cookie-banner-text{margin:.55rem 0 0;font-size:.9rem;line-height:1.55;color:rgba(255,255,255,.82);}" +
      ".cookie-banner-links{margin:.55rem 0 0;}" +
      ".cookie-banner-links a{color:#ffd915;font-size:.85rem;text-decoration:underline;}" +
      ".cookie-banner-actions{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem;}" +
      ".cookie-btn{border:1px solid #b40100;padding:.65rem 1.1rem;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;}" +
      ".cookie-btn-primary{background:#b40100;color:#fff;}" +
      ".cookie-btn-primary:hover{background:#fff;color:#b40100;}" +
      ".cookie-btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.35);}" +
      ".cookie-btn-ghost:hover{border-color:#fff;}" +
      "body.cookie-banner-open{padding-bottom:11.5rem;}" +
      "@media (max-width:640px){body.cookie-banner-open{padding-bottom:14.5rem;}}";
    document.head.appendChild(style);
  }

  function showBanner() {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;
    banner.hidden = false;
    document.body.classList.add("cookie-banner-open");
  }

  function hideBanner() {
    const banner = document.getElementById("cookie-banner");
    if (!banner) return;
    banner.hidden = true;
    document.body.classList.remove("cookie-banner-open");
  }

  function refreshI18n() {
    const langBtn = document.querySelector(".lang-btn.is-active");
    if (langBtn) langBtn.click();
  }

  function mountBanner() {
    ensureStyles();
    if (!document.getElementById("cookie-banner")) {
      document.body.insertAdjacentHTML("beforeend", bannerHtml());
    }
    document.querySelectorAll("[data-cookie]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-cookie");
        setConsent(value);
        applyConsent(value);
        hideBanner();
      });
    });
    refreshI18n();
  }

  function openSettings() {
    mountBanner();
    showBanner();
  }

  function init() {
    const existing = getConsent();
    if (existing === "all" || existing === "necessary") {
      applyConsent(existing);
    } else {
      mountBanner();
      showBanner();
    }

    document.querySelectorAll("[data-cookie-settings]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        openSettings();
      });
    });
  }

  window.kodamCookies = { openSettings: openSettings };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
