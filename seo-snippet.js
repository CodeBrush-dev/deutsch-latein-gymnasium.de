// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.deutsch-latein-gymnasium.de",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.deutsch-latein-gymnasium.de/","title_tag":"Deutsch Nachhilfe & Lateinunterricht München | Deutsch-Latein-Unterricht","meta_description":"Individueller Sprachunterricht und Deutsch Nachhilfe München sowie Lateinunterricht online. Deutsch und Latein Coaching für Schüler – erfolgreich lernen mit Erfahrung."},{"page_url":"https://www.deutsch-latein-gymnasium.de/aktuelle-infos","title_tag":"Erfolgreiche Nachhilfe München – Aktuelle Infos | Deutsch-Latein-Unterricht","meta_description":"Aktuelle Infos zu erfolgreicher Nachhilfe München in Deutsch und Latein. Online Deutsch Coaching und Lateinunterricht für bessere Noten und sicheres Abitur."},{"page_url":"https://www.deutsch-latein-gymnasium.de/blank-3","title_tag":"Individueller Sprachunterricht online | Deutsch-Latein-Unterricht","meta_description":"Individueller Sprachunterricht und Deutsch und Latein Coaching: Online Deutsch Coaching und Lateinunterricht für Schüler – flexibel, persönlich, wirksam."},{"page_url":"https://www.deutsch-latein-gymnasium.de/über-mich","title_tag":"Deutschunterricht & Lateinunterricht München | Deutsch-Latein-Unterricht","meta_description":"Langjährig erfahrene Lehrerin für Deutschunterricht München und Lateinunterricht München. Erfolgreiche Nachhilfe und Kinder- und Jugendcoaching für Schüler."},{"page_url":"https://www.deutsch-latein-gymnasium.de/dein-termin","title_tag":"Online Deutsch Coaching & Latein Nachhilfe | Deutsch-Latein-Unterricht","meta_description":"Online Deutsch Coaching, Deutsch Nachhilfe und Latein Nachhilfe – flexible Termine, Einzelunterricht und Gutscheine. Erfolgreiche Nachhilfe München bequem online."},{"page_url":"https://www.deutsch-latein-gymnasium.de/bewertungen","title_tag":"Erfolgreiche Nachhilfe München – Bewertungen | Deutsch-Latein-Unterricht","meta_description":"Erfahrungsberichte zu erfolgreicher Nachhilfe München in Deutsch und Latein. Individueller Sprachunterricht, Online Deutsch Coaching und Latein Nachhilfe."},{"page_url":"https://www.deutsch-latein-gymnasium.de/prüfungsangst-coaching","title_tag":"Prüfungsangst Coaching München online | Deutsch-Latein-Unterricht","meta_description":"Spezialisiertes Prüfungsangst Coaching München – online für Schüler. Kinder- und Jugendcoaching München für mehr Sicherheit, Motivation und erfolgreiche Prüfungen."},{"page_url":"https://www.deutsch-latein-gymnasium.de/das-coachingbuch","title_tag":"Kinder- und Jugendcoaching München – Coachingbuch | Deutsch-Latein-Unterricht","meta_description":"Begleitendes Coachingbuch zum Kinder- und Jugendcoaching München. Unterstützt Prüfungsangst Coaching und erfolgreiches Lernen in Deutsch und Latein."},{"page_url":"https://www.deutsch-latein-gymnasium.de/blank-2","title_tag":"Kontakt – Deutsch Nachhilfe & Latein Nachhilfe München | Deutsch-Latein-Unterricht","meta_description":"Kontakt für Deutsch Nachhilfe München, Latein Nachhilfe München und Online Deutsch Coaching. Individueller Sprachunterricht und Deutsch und Latein Coaching."}],"keywords":["Deutschunterricht München","Lateinunterricht München","Online Deutsch Coaching","Deutsch Nachhilfe München","Latein Nachhilfe München","Prüfungsangst Coaching München","Individueller Sprachunterricht","Deutsch und Latein Coaching","Erfolgreiche Nachhilfe München","Kinder- und Jugendcoaching München"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.deutsch-latein-gymnasium.de/#service",
  "name": "Deutsch- und Latein-Unterricht online",
  "url": "https://www.deutsch-latein-gymnasium.de/",
  "description": "Individueller Online-Unterricht in Latein und Deutsch von der 5. Klasse bis zum Abitur, ergänzt durch Kinder- und Jugendcoaching sowie Prüfungsangst-Coaching.",
  "image": "https://static.wixstatic.com/media/b8c164_9f684a6288b8467c909b447922f3a53b~mv2.jpg/v1/fill/w_147,h_83,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/b8c164_9f684a6288b8467c909b447922f3a53b~mv2.jpg",
  "serviceType": "Online-Nachhilfe und Coaching in Deutsch und Latein",
  "provider": {
    "@type": "Person",
    "name": "Angelika Mader",
    "description": "Angelika Mader M.A., Coach mit über 25 Jahren Erfahrung im Einzelunterricht Latein und Deutsch von der 5. Klasse bis zum Abitur sowie langjähriger Tätigkeit als Kinder- und Jugendcoach.",
    "email": "mailto:amkinderundjugendcoaching@gmail.com"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Deutschland (online)"
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "Einzeltermin Deutsch- und Latein-Unterricht 90 Minuten",
      "description": "Online-Einzelunterricht in Deutsch oder Latein, individuell vorbereitet, Dauer 90 Minuten.",
      "price": "89.00",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Einzeltermin Deutsch- und Latein-Unterricht 60 Minuten",
      "description": "Online-Einzelunterricht in Deutsch oder Latein, individuell vorbereitet, Dauer 60 Minuten.",
      "price": "67.00",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Kurztermin Deutsch- und Latein-Unterricht 45 Minuten",
      "description": "Online-Kurztermin in Deutsch oder Latein, wenn es schnell gehen soll, Dauer 45 Minuten.",
      "price": "53.00",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Prüfungsangst-Coaching 90 Minuten",
      "description": "Online-Coaching gegen Prüfungsangst mit EFT- und Lichtstrahlmethode, Dauer 90 Minuten.",
      "price": "185.00",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Unterricht und Coaching",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Deutsch-Unterricht online",
        "description": "Einzelunterricht in Deutsch mit Fokus auf Grammatik, Satzbau, Wortschatz, Kommasetzung, Stilmittel, Aufsatzschreiben, Textanalyse sowie Dramen- und Gedichtinterpretation."
      },
      {
        "@type": "Offer",
        "name": "Latein-Unterricht online",
        "description": "Einzelunterricht in Latein mit Fokus auf Satzkonstruktionen, Wortschatz und grammatikalische Besonderheiten zur Vorbereitung auf Schulaufgaben und Abitur."
      },
      {
        "@type": "Offer",
        "name": "Kinder- und Jugendcoaching online",
        "description": "Kinder- und Jugendcoaching zur Unterstützung bei Motivation, Lerntechnik, Lernstruktur und Prüfungsangst."
      }
    ]
  },
  "sameAs": [
    "https://www.deutsch-latein-gymnasium.de/aktuelle-infos",
    "https://www.deutsch-latein-gymnasium.de/blank-3",
    "https://www.deutsch-latein-gymnasium.de/%C3%BCber-mich",
    "https://www.deutsch-latein-gymnasium.de/dein-termin",
    "https://www.deutsch-latein-gymnasium.de/bewertungen",
    "https://www.deutsch-latein-gymnasium.de/pr%C3%BCfungsangst-coaching",
    "https://www.deutsch-latein-gymnasium.de/das-coachingbuch",
    "https://www.deutsch-latein-gymnasium.de/blank-2"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
