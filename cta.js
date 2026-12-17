(function () {
  const calendarIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 3.5v3.2M16 3.5v3.2M3.5 10h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.2 14.2h2.2M13.6 14.2h2.2M8.2 17.4h2.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const whatsappIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 3.2A8.7 8.7 0 0 0 3.4 11.8c0 1.53.4 3.02 1.16 4.34L3.2 20.8l4.78-1.33A8.74 8.74 0 0 0 12.04 20.5 8.7 8.7 0 0 0 20.8 11.8 8.7 8.7 0 0 0 12.04 3.2Zm0 15.86c-1.3 0-2.57-.35-3.68-1.01l-.26-.16-2.84.79.76-2.76-.17-.28a7.2 7.2 0 0 1-1.1-3.84 7.29 7.29 0 0 1 7.29-7.28 7.29 7.29 0 0 1 7.28 7.28 7.29 7.29 0 0 1-7.28 7.26Zm4-5.46c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.5.11-.14.22-.57.71-.7.86-.13.14-.26.16-.48.05-.22-.11-.93-.34-1.77-1.09-.65-.58-1.1-1.3-1.22-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.14-.22.22-.37.07-.14.04-.27-.02-.38-.05-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.42c-.14 0-.38.05-.58.27-.2.22-.76.74-.76 1.81s.78 2.1.89 2.24c.11.14 1.53 2.34 3.71 3.28.52.22.92.36 1.24.46.52.16 1 .14 1.37.08.42-.06 1.3-.53 1.48-1.04.18-.51.18-.95.13-1.04-.05-.1-.2-.16-.42-.27Z"/></svg>';

  function markup() {
    return (
      '<div id="cta-fab">' +
      '<div id="cta-fab-menu" hidden>' +
      '<a href="https://wa.me/66627231234" target="_blank" rel="noopener noreferrer">' +
      '<span class="cta-icon cta-icon-wa">' +
      whatsappIcon +
      "</span>" +
      '<span data-i18n="b1_wa">แชท WhatsApp (สาขา 1)</span>' +
      "</a>" +
      '<a href="https://wa.me/66621724999" target="_blank" rel="noopener noreferrer">' +
      '<span class="cta-icon cta-icon-wa">' +
      whatsappIcon +
      "</span>" +
      '<span data-i18n="b2_wa">แชท WhatsApp (สาขา 2)</span>' +
      "</a>" +
      "</div>" +
      '<button type="button" id="cta-fab-btn" aria-expanded="false" aria-controls="cta-fab-menu">' +
      '<span class="cta-icon cta-icon-cal">' +
      calendarIcon +
      "</span>" +
      '<span data-i18n="cta_book">จองโต๊ะ</span>' +
      "</button>" +
      "</div>"
    );
  }

  function ensureStyles() {
    if (document.getElementById("cta-fab-style")) return;
    const style = document.createElement("style");
    style.id = "cta-fab-style";
    style.textContent =
      "#cta-fab{position:fixed;right:1.15rem;bottom:1.15rem;z-index:40;display:flex;flex-direction:column;align-items:flex-end;gap:.7rem;}" +
      "body.cookie-banner-open #cta-fab{bottom:12.6rem;}" +
      "#cta-fab-menu{display:flex;flex-direction:column;gap:.5rem;min-width:16.2rem;}" +
      "#cta-fab-menu[hidden]{display:none!important;}" +
      "#cta-fab-menu a{display:flex;align-items:center;gap:.7rem;background:rgba(17,17,17,.94);color:#fff;border:1px solid rgba(255,217,21,.28);border-radius:999px;padding:.55rem .95rem .55rem .55rem;font-size:.82rem;text-decoration:none;box-shadow:0 14px 32px rgba(0,0,0,.22);backdrop-filter:blur(8px);transition:transform .18s ease,border-color .18s ease,background .18s ease;}" +
      "#cta-fab-menu a:hover{transform:translateY(-1px);border-color:#25D366;background:#171717;}" +
      "#cta-fab-btn{display:inline-flex;align-items:center;gap:.65rem;border:1px solid #b40100;background:linear-gradient(180deg,#c41211 0%,#b40100 100%);color:#fff;border-radius:999px;padding:.55rem 1.15rem .55rem .55rem;font-size:.78rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 14px 34px rgba(180,1,0,.34),0 0 0 4px rgba(255,217,21,.18);transition:transform .18s ease,box-shadow .18s ease,background .18s ease,color .18s ease;}" +
      "#cta-fab-btn:hover{transform:translateY(-1px);background:#fff;color:#b40100;box-shadow:0 16px 36px rgba(180,1,0,.2),0 0 0 4px rgba(255,217,21,.28);}" +
      "#cta-fab-btn[aria-expanded='true']{background:#111;border-color:#111;color:#ffd915;}" +
      ".cta-icon{display:inline-flex;align-items:center;justify-content:center;width:2.15rem;height:2.15rem;border-radius:999px;flex:0 0 auto;}" +
      ".cta-icon svg{width:1.15rem;height:1.15rem;}" +
      ".cta-icon-cal{background:rgba(255,255,255,.16);}" +
      "#cta-fab-btn:hover .cta-icon-cal{background:rgba(180,1,0,.1);}" +
      "#cta-fab-btn[aria-expanded='true'] .cta-icon-cal{background:rgba(255,217,21,.14);}" +
      ".cta-icon-wa{background:#25D366;color:#fff;}" +
      "@media (max-width:640px){body.cookie-banner-open #cta-fab{bottom:15.6rem;}#cta-fab{right:.85rem;bottom:.85rem;}#cta-fab-menu{min-width:15.2rem;}#cta-fab-btn{padding-right:1rem;}}";
    document.head.appendChild(style);
  }

  function refreshI18n() {
    const langBtn = document.querySelector(".lang-btn.is-active");
    if (langBtn) langBtn.click();
  }

  function init() {
    ensureStyles();
    if (!document.getElementById("cta-fab")) {
      document.body.insertAdjacentHTML("beforeend", markup());
    }

    const btn = document.getElementById("cta-fab-btn");
    const menu = document.getElementById("cta-fab-menu");
    if (!btn || !menu) return;

    function closeMenu() {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("#cta-fab")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    refreshI18n();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
