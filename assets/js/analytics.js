(() => {
  const measurementId = "G-SH0D7BVPFC";
  const choiceKey = "nissrine_analytics_choice";
  const productionHost = "nissrine-sg.github.io";
  let analyticsLoaded = false;

  const readChoice = () => {
    try { return window.localStorage.getItem(choiceKey); }
    catch { return null; }
  };

  const saveChoice = (choice) => {
    try { window.localStorage.setItem(choiceKey, choice); }
    catch { /* Le choix reste valable pour cette page si le stockage est bloqué. */ }
  };

  const clearAnalyticsCookies = () => {
    const names = document.cookie.split(";").map((part) => part.trim().split("=")[0]);
    for (const name of names) {
      if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
      for (const path of ["/", "/nissrinesghir/"]) {
        document.cookie = `${name}=; Max-Age=0; Path=${path}; SameSite=Lax`;
      }
    }
  };

  const loadAnalytics = () => {
    if (window.location.hostname !== productionHost) return;
    window[`ga-disable-${measurementId}`] = false;
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId);
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  };

  const addStyles = () => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/css/consent.css?v=20261212";
    document.head.appendChild(link);
  };

  const closeNotice = () => document.getElementById("cookie-notice")?.remove();

  const choose = (choice) => {
    saveChoice(choice);
    if (choice === "accepted") loadAnalytics();
    else {
      window[`ga-disable-${measurementId}`] = true;
      clearAnalyticsCookies();
    }
    closeNotice();
  };

  const showNotice = () => {
    if (document.getElementById("cookie-notice")) return;
    const notice = document.createElement("section");
    notice.id = "cookie-notice";
    notice.className = "cookie-notice";
    notice.setAttribute("role", "region");
    notice.setAttribute("aria-labelledby", "cookie-notice-title");
    notice.innerHTML = `
      <div class="cookie-notice-copy">
        <h2 id="cookie-notice-title">Statistiques facultatives</h2>
        <p>Le site fonctionne sans cookies de mesure. Avec votre accord, Google Analytics indique les pages consultées, les clics sur le contact, le CV ou la prise de rendez-vous, et les formulaires envoyés. Ces chiffres aident à améliorer le site ; le contenu de vos messages n’est pas transmis à Analytics. <a href="privacy.html">Politique de confidentialité</a>.</p>
      </div>
      <div class="cookie-notice-actions">
        <button type="button" data-cookie-choice="refused">Laisser désactivé</button>
        <button type="button" data-cookie-choice="accepted">Activer</button>
      </div>`;
    notice.querySelectorAll("[data-cookie-choice]").forEach((button) => {
      button.addEventListener("click", () => choose(button.dataset.cookieChoice));
    });
    document.body.appendChild(notice);
  };

  const addSettingsLink = () => {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const target = footer.querySelector(".footer-legal") || footer.querySelector(".copyright") || footer;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cookie-settings";
    button.textContent = "Statistiques et cookies";
    button.addEventListener("click", () => {
      showNotice();
      document.querySelector("#cookie-notice [data-cookie-choice]")?.focus();
    });
    target.appendChild(button);
  };

  const init = () => {
    addStyles();
    addSettingsLink();
    if (readChoice() === "accepted") loadAnalytics();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else init();
})();
