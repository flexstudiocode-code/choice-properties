/* ==========================================================================
   HAVEN & KEY REALTY — render.js
   --------------------------------------------------------------------------
   Reads window.SITE_CONFIG (js/config.js) and pushes it into the page:

   1. [data-render="path.to.key"]  → replaces the element's text content.
      Supports {{accent}}…{{/accent}} sentinels for gradient keyword spans.
   2. [data-render-attr="attr:path.to.key"] → sets an attribute (src, href…).
      Multiple pairs allowed, separated by ";".
   3. [data-render-list] containers → rebuilt from config arrays using the
      template named in data-list-type (stats, listings-featured,
      listings-all, neighborhoods, services, process, testimonials, faqs,
      timeline, credentials, marquee).
   4. <head> surgery → title, meta description/keywords, canonical, OG and
      Twitter tags, plus JSON-LD (RealEstateAgent / ItemList / FAQPage).
   5. [data-map-embed] iframes → OpenStreetMap URL computed from
      config.contact.map (no API key).
   6. [data-render-year] → config.footer.copyright with {year} substituted.
   7. [data-phone-link] / [data-mailto] anchors → tel: / mailto: hrefs.

   The HTML already contains identical baked-in content (SEO + no-JS), so
   this script only overwrites. If the script fails, the site still works.
   ========================================================================== */

(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var doc = document;

  /* ---------- tiny helpers ---------- */

  function resolve(path) {
    if (!path) return "";
    return path.split(".").reduce(function (o, k) {
      return o == null ? o : o[k];
    }, C);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Config-driven price display: "lakh-crore" style prints compact Indian
     units (₹1.25 Cr, ₹85 L); anything else falls back to group-formatted
     numbers with the config symbol (₹12,50,000). */
  function fmtPrice(listing) {
    var price = listing.price;
    var note = listing.priceNote || "";
    var sym = (C.currency && C.currency.symbol) || "₹";
    var locale = (C.currency && C.currency.locale) || "en-IN";
    if (!C.currency || C.currency.style === "lakh-crore") {
      if (price >= 10000000) return sym + trim(price / 10000000) + " Cr" + note;
      if (price >= 100000) return sym + trim(price / 100000) + " L" + note;
      if (price >= 1000) return sym + trim(price / 1000) + "K" + note;
      return sym + new Intl.NumberFormat(locale).format(price) + note;
    }
    return sym + " " + new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(price) + note;
  }

  function trim(x) {
    return (Math.round(x * 100) / 100).toString();
  }

  function fmtNum(n) {
    return Number(n).toLocaleString((C.currency && C.currency.locale) || "en-IN");
  }

  /* Config-driven market label used in image alt text, e.g. "Kochi, Kerala". */
  function marketLabel() {
    var a = C.contact && C.contact.address;
    if (a && a.city) return a.city + (a.region ? ", " + a.region : "");
    return "";
  }

  /* accent sentinel: "A {{accent}}word{{/accent}} B" → [text, word, text] */
  function accentSplit(str) {
    var m = String(str).match(/^(.*)\{\{accent\}\}([\s\S]*?)\{\{\/accent\}\}([\s\S]*)$/);
    if (!m) return null;
    return { before: m[1], accent: m[2], after: m[3] };
  }

  /* ---------- 1. text + attribute rendering ---------- */

  function setText(el, path) {
    var value = resolve(path);
    if (value == null) return;
    var parts = accentSplit(value);
    if (parts) {
      el.textContent = "";
      if (parts.before) el.appendChild(doc.createTextNode(parts.before));
      var span = doc.createElement("span");
      span.className = "accent";
      span.textContent = parts.accent;
      el.appendChild(span);
      if (parts.after) el.appendChild(doc.createTextNode(parts.after));
    } else {
      el.textContent = value;
    }
  }

  function setAttr(el, spec) {
    /* spec: "src:brand.logo; alt:brand.logoAlt" */
    String(spec)
      .split(";")
      .forEach(function (pair) {
        var i = pair.indexOf(":");
        if (i < 1) return;
        var attr = pair.slice(0, i).trim();
        var value = resolve(pair.slice(i + 1).trim());
        if (attr && value != null) el.setAttribute(attr, value);
      });
  }

  doc.querySelectorAll("[data-render]").forEach(function (el) {
    setText(el, el.getAttribute("data-render"));
  });
  doc.querySelectorAll("[data-render-attr]").forEach(function (el) {
    setAttr(el, el.getAttribute("data-render-attr"));
  });

  /* phone / email anchors */
  doc.querySelectorAll("[data-phone-link]").forEach(function (el) {
    el.setAttribute("href", "tel:" + (C.contact && C.contact.phone ? C.contact.phone : ""));
  });
  doc.querySelectorAll("[data-mailto]").forEach(function (el) {
    el.setAttribute("href", "mailto:" + (C.contact && C.contact.email ? C.contact.email : ""));
  });

  /* map embed — computed from coords so the studio only edits lat/lng */
  doc.querySelectorAll("[data-map-embed]").forEach(function (frame) {
    var m = C.contact && C.contact.map;
    if (!m || !m.lat || !m.lng) return;
    var d = 0.004; /* ~ half a kilometer around the marker */
    var bbox =
      (m.lng - d) + "%2C" + (m.lat - d) + "%2C" + (m.lng + d) + "%2C" + (m.lat + d);
    frame.setAttribute(
      "src",
      "https://www.openstreetmap.org/export/embed.html?bbox=" +
        bbox +
        "&layer=mapnik&marker=" +
        m.lat +
        "%2C" +
        m.lng
    );
  });

  /* footer copyright year */
  doc.querySelectorAll("[data-render-year]").forEach(function (el) {
    var tpl = C.footer && C.footer.copyright;
    if (!tpl) return;
    el.textContent = tpl.replace("{year}", String(new Date().getFullYear()));
  });

  /* ---------- 2. list builders ---------- */

  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  };

  function statusClass(status) {
    return String(status).toLowerCase().replace(/\s+/g, "-");
  }

  /* Property card — used by featured bento + listings grid + baked HTML */
  function cardHTML(l, isBento) {
    var status = String(l.status).toLowerCase();
    return (
      '<article class="property-card reveal' + (isBento ? " bento-featured" : "") +
      '" data-listing-id="' + l.id + '">' +
      '<a class="prop-media" href="listings.html?listing=' + l.id + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + l.image + '" alt="' + escapeHTML(l.title + " — " + l.neighborhood + ", " + marketLabel()) +
      '" loading="lazy" width="800" height="600">' +
      '<span class="chip chip--' + statusClass(status) + '">' + escapeHTML(l.status) + "</span>" +
      (l.tags && l.tags[0] ? '<span class="chip chip--tag">' + escapeHTML(l.tags[0]) + "</span>" : "") +
      "</a>" +
      '<div class="prop-body">' +
      '<div class="prop-price">' + fmtPrice(l) + "</div>" +
      '<ul class="prop-specs">' +
      "<li>" + ICONS.bed + "<span>" + l.beds + " bd</span></li>" +
      "<li>" + ICONS.bath + "<span>" + l.baths + " ba</span></li>" +
      "<li>" + ICONS.area + "<span>" + fmtNum(l.sqft) + " sqft</span></li>" +
      "</ul>" +
      '<h3 class="prop-title"><a href="listings.html?listing=' + l.id + '">' + escapeHTML(l.title) + "</a></h3>" +
      '<p class="prop-loc">' + ICONS.pin + "<span>" + escapeHTML(l.address) + "</span></p>" +
      "</div>" +
      "</article>"
    );
  }

  function initials(name) {
    return String(name)
      .split(/\s+/)
      .slice(0, 2)
      .map(function (w) { return w.charAt(0); })
      .join("")
      .toUpperCase();
  }

  function stars(n) {
    var s = "";
    for (var i = 0; i < (n || 5); i++) s += "\u2605";
    return s;
  }

  var builders = {
    /* ---------- animated stat counters ---------- */
    stats: function (list) {
      return list
        .map(function (s) {
          return (
            '<div class="stat">' +
            '<strong><span data-count="' + s.value + '" data-prefix="' + escapeHTML(s.prefix) +
            '" data-suffix="' + escapeHTML(s.suffix) + '">' + escapeHTML(s.prefix + s.value + s.suffix) +
            "</span></strong>" +
            '<span class="stat-label">' + escapeHTML(s.label) + "</span>" +
            "</div>"
          );
        })
        .join("");
    },

    /* ---------- featured bento grid (homepage) ---------- */
    "listings-featured": function (list) {
      return list
        .filter(function (l) { return l.featured; })
        .map(function (l, i) { return cardHTML(l, i === 0); })
        .join("");
    },

    /* ---------- full listings grid (listings page) ---------- */
    "listings-all": function (list) {
      return list.map(function (l) { return cardHTML(l, false); }).join("");
    },

    /* ---------- neighborhoods (editorial travelogue rows) ---------- */
    neighborhoods: function (list) {
      return list
        .map(function (n, i) {
          var num = String(i + 1).length < 2 ? "0" + (i + 1) : String(i + 1);
          return (
            '<article class="hood-item reveal">' +
            '<a class="hood-item-media" href="listings.html?area=' + encodeURIComponent(n.name) +
            '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + n.image + '" alt="Illustrated skyline of ' + escapeHTML(n.name) +
            ', ' + marketLabel() + '" loading="lazy" width="640" height="420">' +
            "</a>" +
            '<div class="hood-item-body">' +
            '<span class="hood-item-num" aria-hidden="true">' + num + "</span>" +
            "<h3>" + escapeHTML(n.name) + "</h3>" +
            "<p>" + escapeHTML(n.tagline) + "</p>" +
            "</div>" +
            '<div class="hood-item-avg">' + escapeHTML(n.avg) + "</div>" +
            "</article>"
          );
        })
        .join("");
    },

    /* ---------- services ---------- */
    services: function (list) {
      return list
        .map(function (s, i) {
          var num = String(i + 1).length < 2 ? "0" + (i + 1) : String(i + 1);
          return (
            '<article class="service-card reveal">' +
            '<span class="svc-num" aria-hidden="true">' + num + "</span>" +
            "<h3>" + escapeHTML(s.title) + "</h3>" +
            "<p>" + escapeHTML(s.blurb) + "</p>" +
            '<ul class="checklist checklist--compact">' +
            s.bullets
              .map(function (b) {
                return "<li>" + ICONS.check + "<span>" + escapeHTML(b) + "</span></li>";
              })
              .join("") +
            "</ul>" +
            "</article>"
          );
        })
        .join("");
    },

    /* ---------- process steps ---------- */
    process: function (list) {
      return list
        .map(function (p, i) {
          var num = String(i + 1).length < 2 ? "0" + (i + 1) : String(i + 1);
          return (
            '<div class="step reveal">' +
            '<span class="step-num" aria-hidden="true">' + num + "</span>" +
            "<h3>" + escapeHTML(p.title) + "</h3>" +
            "<p>" + escapeHTML(p.text) + "</p>" +
            "</div>"
          );
        })
        .join("");
    },

    /* ---------- testimonials slider slides + dots ---------- */
    "testimonials-slides": function (list) {
      return list
        .map(function (t, i) {
          return (
            '<div class="t-slide" role="group" aria-roledescription="slide" aria-label="Testimonial ' +
            (i + 1) + " of " + list.length + '">' +
            '<figure class="testimonial">' +
            '<div class="stars" aria-label="Rated ' + t.stars + " out of 5\">" + stars(t.stars) + "</div>" +
            "<blockquote>" + escapeHTML(t.quote) + "</blockquote>" +
            "<footer>" +
            '<span class="avatar" aria-hidden="true">' + initials(t.name) + "</span>" +
            "<div>" +
            '<div class="who">' + escapeHTML(t.name) + "</div>" +
            '<div class="role">' + escapeHTML(t.home || t.role) + "</div>" +
            "</div>" +
            "</footer>" +
            "</figure>" +
            "</div>"
          );
        })
        .join("");
    },

    /* ---------- FAQs (accordion) ---------- */
    faqs: function (list) {
      return list
        .map(function (f) {
          return (
            '<details class="faq-item">' +
            "<summary>" + escapeHTML(f.q) + '<span class="chevron">' + ICONS.chevron + "</span></summary>" +
            '<div class="faq-body">' + escapeHTML(f.a) + "</div>" +
            "</details>"
          );
        })
        .join("");
    },

    /* ---------- agent timeline (about page) ---------- */
    timeline: function (list) {
      return list
        .map(function (t) {
          return (
            '<div class="timeline-item reveal">' +
            '<span class="year">' + escapeHTML(t.year) + "</span>" +
            "<h4>" + escapeHTML(t.title) + "</h4>" +
            "<p>" + escapeHTML(t.text) + "</p>" +
            "</div>"
          );
        })
        .join("");
    },

    /* ---------- credentials checklist (about page) ---------- */
    credentials: function (list) {
      return list
        .map(function (c) {
          return (
            "<li class=\"credential\">" + ICONS.check + "<span>" + escapeHTML(c) + "</span></li>"
          );
        })
        .join("");
    },

    /* ---------- marquee ribbon ---------- */
    marquee: function (list) {
      var html = list
        .map(function (item) {
          return '<span class="marquee-item">' + escapeHTML(item) + "</span>";
        })
        .join("");
      return html + '<span class="marquee-item" aria-hidden="true">' +
        list.map(function (item) { return escapeHTML(item); }).join("</span><span class=\"marquee-item\" aria-hidden=\"true\">") + "</span>";
    },

    /* ---------- footer quick links (from config.nav) ---------- */
    "footer-links": function (list) {
      return list
        .map(function (n) {
          return '<li><a href="' + escapeHTML(n.href) + '">' + escapeHTML(n.label) + "</a></li>";
        })
        .join("");
    },

    /* ---------- homepage search chips (Buy / Rent / Sold) ---------- */
    "search-statuses": function (list) {
      return list
        .map(function (s) {
          return (
            '<button type="button" class="search-chip' + (s.active ? " is-active" : "") +
            '" data-search-status="' + escapeHTML(s.value) + '" aria-pressed="' +
            (s.active ? "true" : "false") + '">' + escapeHTML(s.label) + "</button>"
          );
        })
        .join("");
    },

    /* ---------- area select options (homepage + listings filter) ---------- */
    "area-options": function (list) {
      return list
        .map(function (a) {
          return '<option value="' + escapeHTML(a.value) + '">' + escapeHTML(a.label) + "</option>";
        })
        .join("");
    },

    /* ---------- price select options ---------- */
    "price-options": function (list) {
      return list
        .map(function (p) {
          return (
            '<option value="' + escapeHTML(p.value) + '"' +
            ' data-min="' + (p.min == null ? "" : p.min) + '"' +
            ' data-max="' + (p.max == null ? "" : p.max) + '">' +
            escapeHTML(p.label) + "</option>"
          );
        })
        .join("");
    },

    /* ---------- listings filter chips: status + type (from the data) ---------- */
    "filter-statuses": function (list) {
      var seen = {};
      var out =
        '<button type="button" class="chip-filter is-active" data-filter-status="all" aria-pressed="true">All</button>';
      list.forEach(function (l) {
        var key = String(l.status).toLowerCase().replace(/\s+/g, "-");
        if (seen[key]) return;
        seen[key] = true;
        out +=
          '<button type="button" class="chip-filter" data-filter-status="' + key +
          '" aria-pressed="false">' + escapeHTML(l.status) + "</button>";
      });
      return out;
    },
    "filter-types": function (list) {
      var seen = {};
      var out =
        '<button type="button" class="chip-filter is-active" data-filter-type="all" aria-pressed="true">All</button>';
      list.forEach(function (l) {
        var key = String(l.type).toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        out +=
          '<button type="button" class="chip-filter" data-filter-type="' + key +
          '" aria-pressed="false">' + escapeHTML(l.type) + "</button>";
      });
      return out;
    },

    /* ---------- beds + sort select options ---------- */
    "beds-options": function (list) {
      return list
        .map(function (b) {
          return '<option value="' + b.min + '">' + escapeHTML(b.label) + "</option>";
        })
        .join("");
    },
    "sort-options": function (list) {
      return list
        .map(function (s, i) {
          return '<option value="' + escapeHTML(s.value) + '"' + (i === 0 ? " selected" : "") + ">" + escapeHTML(s.label) + "</option>";
        })
        .join("");
    },
  };

  doc.querySelectorAll("[data-render-list]").forEach(function (container) {
    var type = container.getAttribute("data-list-type") || container.getAttribute("data-render-list");
    var path = container.getAttribute("data-render-list");
    var list = resolve(path);
    var fn = builders[type];
    if (!fn || !list || !list.length) return;
    container.innerHTML = fn(list);
    /* drop the attribute so main.js / filters never double-render */
    container.removeAttribute("data-render-list");
  });

  /* ---------- 3. SEO: head surgery ---------- */

  var page = doc.body.getAttribute("data-page") || "index";
  var seoPage = (C.seo && C.seo.pages && C.seo.pages[page]) || {};
  var siteUrl = C.seo && C.seo.siteUrl ? C.seo.siteUrl.replace(/\/+$/, "") : "";
  var brandName = C.brand && C.brand.name ? C.brand.name : "";
  var agentName = C.agent && C.agent.name ? C.agent.name : "";
  var phoneDisplay = C.contact && C.contact.phoneDisplay ? C.contact.phoneDisplay : "";

  /* {brand} / {agent} / {phone} tokens so SEO strings follow the config rebrand */
  function subst(str) {
    return String(str)
      .replace(/\{brand\}/g, brandName)
      .replace(/\{agent\}/g, agentName)
      .replace(/\{phone\}/g, phoneDisplay);
  }
  seoPage = {
    title: subst(seoPage.title || ""),
    description: subst(seoPage.description || ""),
    keywords: subst(seoPage.keywords || ""),
    ogTitle: subst(seoPage.ogTitle || ""),
    ogDescription: subst(seoPage.ogDescription || ""),
  };

  function meta(name, content) {
    var el = doc.querySelector('meta[name="' + name + '"]');
    if (el && content) el.setAttribute("content", content);
  }
  function og(prop, content) {
    var el = doc.querySelector('meta[property="' + prop + '"]');
    if (el && content) el.setAttribute("content", content);
  }

  if (seoPage.title) doc.title = seoPage.title;
  meta("description", seoPage.description);
  meta("keywords", seoPage.keywords);
  meta("author", C.seo && C.seo.author);
  og("og:title", seoPage.ogTitle || seoPage.title);
  og("og:description", seoPage.ogDescription || seoPage.description);
  og("og:url", siteUrl ? siteUrl + "/" + page + ".html" : null);
  if (siteUrl && C.seo && C.seo.ogImage) {
    og("og:image", siteUrl + "/" + C.seo.ogImage);
  }
  var tw = doc.querySelector('meta[name="twitter:title"]');
  if (tw && seoPage.ogTitle) tw.setAttribute("content", seoPage.ogTitle);
  var twDesc = doc.querySelector('meta[name="twitter:description"]');
  if (twDesc && seoPage.ogDescription) twDesc.setAttribute("content", seoPage.ogDescription);
  var twImg = doc.querySelector('meta[name="twitter:image"]');
  if (twImg && siteUrl && C.seo && C.seo.ogImage) {
    twImg.setAttribute("content", siteUrl + "/" + C.seo.ogImage);
  }

  var canonical = doc.querySelector('link[rel="canonical"]');
  if (canonical && siteUrl) canonical.setAttribute("href", siteUrl + "/" + page + ".html");

  /* ---------- 4. JSON-LD ---------- */

  var ld = doc.getElementById("site-jsonld");
  if (!ld) return;

  var brand = C.brand || {};
  var agent = C.agent || {};
  var contact = C.contact || {};
  var addr = contact.address || {};

  function personJSON() {
    return {
      "@type": "Person",
      name: agent.name,
      jobTitle: agent.title,
      image: siteUrl ? siteUrl + "/" + agent.photo : agent.photo,
      telephone: contact.phone,
      email: contact.email,
      knowsLanguage: "English, Spanish",
      description: agent.bioIntro,
      workLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: addr.street,
          addressLocality: addr.city,
          addressRegion: addr.region,
          postalCode: addr.zip,
          addressCountry: addr.country,
        },
      },
    };
  }

  function brokerJSON() {
    var social = C.social || {};
    var m = contact.map || {};
    return {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: brand.name,
      description: brand.tagline + " " + agent.bioIntro,
      url: siteUrl ? siteUrl + "/" + page + ".html" : siteUrl,
      logo: siteUrl ? siteUrl + "/" + brand.logo : brand.logo,
      image: siteUrl ? siteUrl + "/" + brand.heroImage : brand.heroImage,
      telephone: contact.phone,
      email: contact.email,
      foundingDate: String(brand.est),
      priceRange: (C.brand && C.brand.priceRange) || "",
      address: {
        "@type": "PostalAddress",
        streetAddress: addr.street,
        addressLocality: addr.city,
        addressRegion: addr.region,
        postalCode: addr.zip,
        addressCountry: addr.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: m.lat,
        longitude: m.lng,
      },
      openingHours: "Mo-Sa 09:00-18:00",
      sameAs: [
        social.facebook,
        social.instagram,
        social.linkedin,
        social.twitter,
        social.youtube,
      ].filter(Boolean),
      employee: [personJSON()],
    };
  }

  var schema;
  if (page === "listings") {
    schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: seoPage.title,
      itemListElement: (C.listings || []).map(function (l, i) {
        return {
          "@type": "ListItem",
          position: i + 1,
          url: siteUrl ? siteUrl + "/listings.html?listing=" + l.id : null,
          item: {
            "@type": "RealEstateListing",
            name: l.title,
            image: siteUrl ? siteUrl + "/" + l.image : l.image,
            url: siteUrl ? siteUrl + "/listings.html?listing=" + l.id : null,
            address: {
              "@type": "PostalAddress",
              streetAddress: l.address,
            },
            numberOfRooms: l.beds,
            numberOfBathroomsTotal: l.baths,
            floorSize: {
              "@type": "QuantitativeValue",
              value: l.sqft,
              unitCode: "FTK",
            },
            offers: {
              "@type": "Offer",
              price: l.price,
              priceCurrency: (C.currency && C.currency.code) || "USD",
              availability: l.status === "Sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
            },
          },
        };
      }),
    };
  } else if (page === "contact") {
    schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (C.faqs || []).map(function (f) {
        return {
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        };
      }),
    };
  } else {
    schema = brokerJSON();
  }

  ld.textContent = JSON.stringify(schema);

  /* ---------- 5. expose shared utilities to main.js ---------- */

  window.HK = {
    cfg: C,
    resolve: resolve,
    escapeHTML: escapeHTML,
    fmtPrice: fmtPrice,
    fmtNum: fmtNum,
    cardHTML: cardHTML,
    statusClass: statusClass,
  };
})();
