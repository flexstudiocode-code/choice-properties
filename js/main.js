/* ==========================================================================
   HAVEN & KEY REALTY — main.js (interactions)
   --------------------------------------------------------------------------
   Sticky glass nav · mobile menu · reveal-on-scroll · animated counters ·
   testimonials slider · FAQ accordion · listing filters/sort · detail modal
   (gallery, specs, features, agent card, viewing form) · contact forms ·
   newsletter · back-to-top · footer year · URL deep-links.
   Runs after render.js; reads window.SITE_CONFIG + window.HK if present.
   Everything degrades gracefully if JS is unavailable.
   ========================================================================== */

(function () {
  "use strict";

  var HK = window.HK || null;
  var C = HK ? HK.cfg : window.SITE_CONFIG;
  var doc = document;
  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- dark / light theme toggle ---------- */
  var rootEl = doc.documentElement;
  var themeBtn = doc.querySelector("[data-theme-toggle]");
  function setTheme(t) {
    rootEl.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
      themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    try { localStorage.setItem("kk-theme", t); } catch (e) {}
  }
  if (themeBtn) {
    var savedTheme = null;
    try { savedTheme = localStorage.getItem("kk-theme"); } catch (e) {}
    var initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initialTheme);
    themeBtn.addEventListener("click", function () {
      rootEl.classList.add("theme-anim");
      window.setTimeout(function () { rootEl.classList.remove("theme-anim"); }, 350);
      setTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------- hero cursor spotlight ---------- */
  var hero = doc.querySelector(".hero");
  var spotlight = doc.querySelector(".hero-spotlight");
  if (hero && spotlight && !reduceMotion &&
      window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    spotlight.classList.add("is-visible");
    var rafSpot = null;
    hero.addEventListener("mousemove", function (e) {
      if (rafSpot) return;
      rafSpot = window.requestAnimationFrame(function () {
        rafSpot = null;
        var r = hero.getBoundingClientRect();
        hero.style.setProperty("--sx", (((e.clientX - r.left) / r.width) * 100).toFixed(2) + "%");
        hero.style.setProperty("--sy", (((e.clientY - r.top) / r.height) * 100).toFixed(2) + "%");
      });
    }, { passive: true });
  }

  /* ---------- sticky glass nav ---------- */
  var header = doc.querySelector(".header");
  var toTop = doc.querySelector(".to-top");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = doc.querySelector(".nav-toggle");
  var mobileMenu = doc.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    function closeMenu() {
      toggle.classList.remove("is-open");
      mobileMenu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
      doc.body.style.overflow = "";
    }
    toggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
      doc.body.style.overflow = open ? "hidden" : "";
      if (open) toggle.focus();
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  doc.body.classList.add("js-reveal");
  var revealEls = doc.querySelectorAll(".reveal");
  function forceVisible(el) {
    el.classList.add("is-visible");
    if (io && io.unobserve) io.unobserve(el);
  }
  var io = null;
  if (!reduceMotion && "IntersectionObserver" in window && revealEls.length) {
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) forceVisible(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
    var pending = false;
    function checkReveal() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        var vh = window.innerHeight || doc.documentElement.clientHeight;
        revealEls.forEach(function (el) {
          if (el.classList.contains("is-visible")) return;
          var r = el.getBoundingClientRect();
          if (r.top < vh + 150) forceVisible(el);
        });
      });
    }
    window.addEventListener("scroll", checkReveal, { passive: true });
    checkReveal();
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- animated counters ---------- */
  var counters = doc.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = prefix + target.toLocaleString() + suffix;
      return;
    }
    var duration = 1600;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent =
        (el.getAttribute("data-prefix") || "") +
        (el.getAttribute("data-count") || "") +
        (el.getAttribute("data-suffix") || "");
    });
  }

  /* ---------- testimonials slider ---------- */
  function initSlider(root) {
    if (!root) return;
    var track = root.querySelector(".t-track");
    var slides = root.querySelectorAll(".t-slide");
    var dotsWrap = root.querySelector(".t-dots");
    var prev = root.querySelector("[data-slide-prev]");
    var next = root.querySelector("[data-slide-next]");
    if (!track || slides.length < 2) return;
    var index = 0;

    function goTo(i, instant) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      root.querySelectorAll(".t-dot").forEach(function (d, di) {
        d.classList.toggle("is-active", di === index);
        d.setAttribute("aria-current", di === index ? "true" : "false");
      });
      slides.forEach(function (s, si) {
        s.setAttribute("aria-hidden", si === index ? "false" : "true");
      });
      if (instant && track.style) track.style.transition = "none";
    }

    if (dotsWrap) dotsWrap.innerHTML = "";
    slides.forEach(function (s, i) {
      var dot = doc.createElement("button");
      dot.type = "button";
      dot.className = "t-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("data-slide-to", String(i));
      dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      dot.setAttribute("aria-current", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () { goTo(i); restart(); });
      dotsWrap && dotsWrap.appendChild(dot);
    });
    slides.forEach(function (s, i) {
      s.setAttribute("aria-hidden", i === 0 ? "false" : "true");
    });

    if (prev) prev.addEventListener("click", function () { goTo(index - 1); restart(); });
    if (next) next.addEventListener("click", function () { goTo(index + 1); restart(); });

    /* keyboard */
    root.setAttribute("tabindex", "0");
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { goTo(index - 1); restart(); }
      if (e.key === "ArrowRight") { goTo(index + 1); restart(); }
    });

    /* auto-advance, paused on hover/focus; never when reduced motion */
    var timer = null;
    function start() {
      if (reduceMotion) return;
      timer = window.setInterval(function () { goTo(index + 1); }, 6000);
    }
    function restart() {
      if (timer) window.clearInterval(timer);
      start();
    }
    root.addEventListener("mouseenter", function () {
      if (timer) window.clearInterval(timer);
    });
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", function () {
      if (timer) window.clearInterval(timer);
    });
    root.addEventListener("focusout", start);
    start();
  }
  doc.querySelectorAll("[data-slider]").forEach(initSlider);

  /* ---------- FAQ accordion: close siblings (keeps <details> semantics) ---------- */
  doc.querySelectorAll(".faq").forEach(function (faq) {
    faq.addEventListener("toggle", function (e) {
      var openItem = e.target;
      if (!openItem.open || !openItem.tagName || openItem.tagName !== "DETAILS") return;
      faq.querySelectorAll("details[open]").forEach(function (other) {
        if (other !== openItem) other.open = false;
      });
    });
  });

  /* ---------- listings page: filters, sort, modal ---------- */
  var grid = doc.querySelector("[data-listings-grid]");
  var modal = doc.querySelector("[data-modal]");

  if (grid) {
    var statusChips = doc.querySelectorAll("[data-filter-status]");
    var typeChips = doc.querySelectorAll("[data-filter-type]");
    var priceSel = doc.querySelector("[data-filter-price]");
    var bedsSel = doc.querySelector("[data-filter-beds]");
    var areaSel = doc.querySelector("[data-filter-area]");
    var sortSel = doc.querySelector("[data-sort]");
    var clearBtn = doc.querySelector("[data-clear-filters]");
    var countEl = doc.querySelector("[data-results-count]");
    var emptyEl = doc.querySelector("[data-no-results]");
    var state = { status: "all", type: "all", price: "all", beds: 0, area: "all", sort: "featured" };

    function listings() {
      return HK && HK.cfg ? HK.cfg.listings : (C && C.listings) || [];
    }

    function getListing(id) {
      var out = null;
      listings().forEach(function (l) { if (l.id === id) out = l; });
      return out;
    }

    function matches(l) {
      if (state.status !== "all" &&
          l.status.toLowerCase().replace(/\s+/g, "-") !== state.status) return false;
      if (state.type !== "all" && l.type.toLowerCase() !== state.type) return false;
      if (state.price !== "all") {
        var min = 0, max = Infinity;
        var opt = priceSel && priceSel.selectedOptions && priceSel.selectedOptions[0];
        if (opt) {
          if (opt.getAttribute("data-min")) min = parseFloat(opt.getAttribute("data-min"));
          if (opt.getAttribute("data-max")) max = parseFloat(opt.getAttribute("data-max"));
        }
        if (l.price < min || l.price > max) return false;
      }
      if (l.beds < state.beds) return false;
      if (state.area !== "all" && l.neighborhood !== state.area) return false;
      return true;
    }

    function sortKey(l) {
      if (state.sort === "price-asc") return l.price;
      if (state.sort === "price-desc") return -l.price;
      if (state.sort === "beds-desc") return -l.beds;
      if (state.sort === "sqft-desc") return -l.sqft;
      if (state.sort === "year-desc") return -l.year;
      return l.featured ? -1 : 0; /* featured first = default order */
    }

    function render() {
      var visible = listings().filter(matches).sort(function (a, b) {
        var ka = sortKey(a), kb = sortKey(b);
        if (ka === kb) return 0;
        return ka < kb ? -1 : 1;
      });
      grid.innerHTML = visible.map(function (l) {
        return HK ? HK.cardHTML(l, false) : "";
      }).join("");
      if (countEl) {
        countEl.textContent = visible.length + " " + (C.sections && C.sections.listings
          ? C.sections.listings.resultsLabel || "homes" : "homes");
      }
      if (emptyEl) emptyEl.hidden = visible.length > 0;
      grid.hidden = visible.length === 0;
      /* re-observe new cards for reveal (reduced-motion users get them
         visible via CSS media query, so skip observation there) */
      if (io) {
        grid.querySelectorAll(".reveal").forEach(function (el) {
          if (!el.classList.contains("is-visible")) io.observe(el);
        });
      } else {
        grid.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.add("is-visible");
        });
      }
    }

    function setStatus(v) {
      state.status = v;
      statusChips.forEach(function (c) {
        var active = c.getAttribute("data-filter-status") === v;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      render();
    }
    function setType(v) {
      state.type = v;
      typeChips.forEach(function (c) {
        var active = c.getAttribute("data-filter-type") === v;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      render();
    }

    statusChips.forEach(function (c) {
      c.addEventListener("click", function () { setStatus(c.getAttribute("data-filter-status")); });
    });
    typeChips.forEach(function (c) {
      c.addEventListener("click", function () { setType(c.getAttribute("data-filter-type")); });
    });
    if (priceSel) priceSel.addEventListener("change", function () {
      state.price = priceSel.value; render();
    });
    if (bedsSel) bedsSel.addEventListener("change", function () {
      state.beds = parseInt(bedsSel.value, 10) || 0; render();
    });
    if (areaSel) areaSel.addEventListener("change", function () {
      state.area = areaSel.value; render();
    });
    if (sortSel) sortSel.addEventListener("change", function () {
      state.sort = sortSel.value; render();
    });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      state = { status: "all", type: "all", price: "all", beds: 0, area: "all", sort: "featured" };
      setType("all");
      setStatus("all");
      if (priceSel) priceSel.value = "all";
      if (bedsSel) bedsSel.value = "0";
      if (areaSel) areaSel.value = "all";
      if (sortSel) sortSel.value = "featured";
      render();
    });

    /* ---------- detail modal ---------- */
    if (modal) {
      var modalGallery = modal.querySelector("[data-modal-gallery]");
      var modalTitle = modal.querySelector("[data-modal-title]");
      var modalAddress = modal.querySelector("[data-modal-address]");
      var modalPrice = modal.querySelector("[data-modal-price]");
      var modalStatus = modal.querySelector("[data-modal-status]");
      var modalSpecs = modal.querySelector("[data-modal-specs]");
      var modalDesc = modal.querySelector("[data-modal-desc]");
      var modalTags = modal.querySelector("[data-modal-tags]");
      var modalFeatures = modal.querySelector("[data-modal-features]");
      var modalAgent = modal.querySelector("[data-modal-agent]");
      var modalForm = modal.querySelector("[data-viewing-form]");
      var modalFormNote = modal.querySelector(".form-note");
      var galleryCounter = modal.querySelector("[data-gallery-counter]");
      var galleryPrev = modal.querySelector("[data-gallery-prev]");
      var galleryNext = modal.querySelector("[data-gallery-next]");
      var modalClose = modal.querySelector("[data-modal-close]");
      var modalFocusables = [];
      var currentListing = null;
      var galleryIndex = 0;
      var lastFocus = null;

      function galleryHTML(l) {
        var imgs = [l.image].concat(l.gallery || []);
        return imgs
          .map(function (src, i) {
            return (
              '<div class="m-gallery-slide' + (i === 0 ? " is-active" : "") + '">' +
              '<img src="' + src + '" alt="' + HK.escapeHTML(l.title) +
              (i === 0 ? " — hero photo" : " — photo " + i) + '" loading="lazy" width="960" height="640">' +
              "</div>"
            );
          })
          .join("");
      }

      function specsHTML(l) {
        var rows = [
          ["Beds", l.beds + " bd"],
          ["Baths", l.baths + " ba"],
          ["Square Feet", HK.fmtNum(l.sqft)],
          ["Lot", l.lot],
          ["Year Built", l.year],
          ["Type", l.type],
          ["Neighborhood", l.neighborhood],
          ["Status", l.status],
        ];
        return rows
          .map(function (r) {
            return "<div class=\"m-spec\"><span>" + HK.escapeHTML(r[0]) +
              "</span><strong>" + HK.escapeHTML(r[1]) + "</strong></div>";
          })
          .join("");
      }

      function agentHTML() {
        return (
          '<div class="m-agent">' +
          '<img src="' + HK.escapeHTML(C.agent.photo) + '" alt="' + HK.escapeHTML(C.agent.photoAlt) +
          '" width="120" height="120" loading="lazy">' +
          "<div>" +
          '<h4 data-render="agent.name">' + HK.escapeHTML(C.agent.name) + "</h4>" +
          '<p data-render="agent.title">' + HK.escapeHTML(C.agent.title) + "</p>" +
          '<p class="m-agent-meta">' + HK.escapeHTML(C.agent.license) + " · " +
          HK.escapeHTML(C.agent.languages) + "</p>" +
          '<p class="m-agent-links"><a data-phone-link href="tel:' + HK.escapeHTML(C.contact.phone) + '">' +
          HK.escapeHTML(C.contact.phoneDisplay) + "</a> · " +
          '<a data-mailto href="mailto:' + HK.escapeHTML(C.contact.email) + '">' +
          HK.escapeHTML(C.contact.email) + "</a></p>" +
          "</div>" +
          "</div>"
        );
      }

      function openModal(id) {
        var l = getListing(id);
        if (!l) return;
        currentListing = l;
        galleryIndex = 0;
        lastFocus = doc.activeElement;
        modalGallery.innerHTML = galleryHTML(l);
        modalTitle.textContent = l.title;
        modalAddress.textContent = l.address;
        modalPrice.textContent = HK.fmtPrice(l);
        modalStatus.textContent = l.status;
        modalStatus.className = "chip chip--" + HK.statusClass(l.status);
        modalSpecs.innerHTML = specsHTML(l);
        modalDesc.innerHTML = l.description
          .split(/\n+/)
          .map(function (p) { return "<p>" + HK.escapeHTML(p) + "</p>"; })
          .join("");
        modalTags.innerHTML = (l.tags || [])
          .map(function (t) { return '<span class="chip chip--tag">' + HK.escapeHTML(t) + "</span>"; })
          .join("");
        modalFeatures.innerHTML = (l.features || [])
          .map(function (f) {
            return (
              '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>' +
              HK.escapeHTML(f) + "</span></li>"
            );
          })
          .join("");
        modalAgent.innerHTML = agentHTML();
        updateGallery();
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        doc.body.style.overflow = "hidden";
        collectFocusables();
        (modalClose || modal).focus();
      }

      function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        doc.body.style.overflow = "";
        if (modalForm) modalForm.reset();
        if (modalFormNote) {
          modalFormNote.className = "form-note";
          modalFormNote.textContent = "";
        }
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        currentListing = null;
      }

      function updateGallery() {
        var imgs = currentListing ? [currentListing.image].concat(currentListing.gallery || []) : [];
        galleryCounter.textContent = (galleryIndex + 1) + " / " + imgs.length;
        modalGallery.querySelectorAll(".m-gallery-slide").forEach(function (s, i) {
          s.classList.toggle("is-active", i === galleryIndex);
        });
      }

      if (galleryPrev) galleryPrev.addEventListener("click", function () {
        var n = (currentListing ? [currentListing.image].concat(currentListing.gallery || []) : []).length;
        galleryIndex = (galleryIndex - 1 + n) % n;
        updateGallery();
      });
      if (galleryNext) galleryNext.addEventListener("click", function () {
        var n = (currentListing ? [currentListing.image].concat(currentListing.gallery || []) : []).length;
        galleryIndex = (galleryIndex + 1) % n;
        updateGallery();
      });
      if (modalClose) modalClose.addEventListener("click", closeModal);

      /* focus trap */
      function collectFocusables() {
        modalFocusables = modal.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, iframe'
        );
      }
      modal.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { closeModal(); return; }
        if (e.key !== "Tab" || !modalFocusables.length) return;
        var first = modalFocusables[0];
        var last = modalFocusables[modalFocusables.length - 1];
        if (e.shiftKey && doc.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && doc.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });

      /* viewing mini-form: mailto / endpoint, never a dead button */
      if (modalForm) {
        modalForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var data = new FormData(modalForm);
          var name = String(data.get("name") || "").trim();
          var email = String(data.get("email") || "").trim();
          if (!name || !email || !/\S+@\S+\.\S+/.test(email)) {
            if (modalFormNote) {
              modalFormNote.className = "form-note is-error";
              modalFormNote.textContent = "Please enter your name and a valid email address.";
            }
            return;
          }
          var note = modalFormNote;
          var cfg = C.contact || {};
          if (cfg.formEndpoint) {
            fetch(cfg.formEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                type: "viewing",
                listing: currentListing ? currentListing.title : "",
                name: name, email: email,
                phone: String(data.get("phone") || ""),
                date: String(data.get("date") || ""),
                message: String(data.get("message") || ""),
              }),
            }).then(function () {
              if (note) {
                note.className = "form-note is-success";
                note.textContent = "Thanks, " + name + " — we'll confirm your viewing shortly.";
              }
              modalForm.reset();
            }).catch(function () {
              if (note) {
                note.className = "form-note is-error";
                note.textContent = "Something went wrong. Please email " + (cfg.email || "") + " directly.";
              }
            });
          } else {
            var subject = (cfg.viewingSubject || "Viewing request") +
              (currentListing ? " — " + currentListing.title : "");
            var body = [
              "Name: " + name,
              "Email: " + email,
              "Phone: " + String(data.get("phone") || ""),
              "Preferred date: " + String(data.get("date") || "Flexible"),
              "",
              String(data.get("message") || ""),
            ].join("\n");
            window.location.href =
              "mailto:" + (cfg.email || "") + "?subject=" + encodeURIComponent(subject) +
              "&body=" + encodeURIComponent(body);
            if (note) {
              note.className = "form-note is-success";
              note.textContent = "Thanks, " + name + " — your email app should open with your viewing request ready to send.";
            }
          }
        });
      }

      /* card click → modal (deep links & no-JS fall back to ?listing= URL) */
      grid.addEventListener("click", function (e) {
        var link = e.target.closest("a[href*='listing=']");
        if (link) {
          e.preventDefault();
          var id = decodeURIComponent(link.getAttribute("href").split("listing=")[1] || "");
          openModal(id);
        }
      });

      /* deep link: ?listing=ID or #listing-ID opens the modal on load */
      function deepLink() {
        var q = location.search.match(/[?&]listing=([^&]+)/);
        var h = location.hash.match(/^#listing-(.+)$/);
        var id = q ? decodeURIComponent(q[1]) : h ? decodeURIComponent(h[1]) : null;
        if (id && modal && getListing(id)) {
          window.setTimeout(function () { openModal(id); }, 60);
        }
      }
      window.addEventListener("load", deepLink);
    }

    render();
  }

  /* ---------- contact form (validated, mailto/endpoint demo handler) ---------- */
  var form = doc.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var topic = String(data.get("topic") || "").trim();
      var message = String(data.get("message") || "").trim();
      if (!name || !email || !message || !/\S+@\S+\.\S+/.test(email)) {
        if (note) {
          note.className = "form-note is-error";
          note.textContent = "Please add your name, a valid email address, and a short message.";
        }
        return;
      }
      var cfg = C.contact || {};
      if (cfg.formEndpoint) {
        fetch(cfg.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "contact", name: name, email: email, phone: phone, topic: topic, message: message }),
        }).then(function () {
          if (note) {
            note.className = "form-note is-success";
            note.textContent = "Thanks, " + name + " — your message is on its way. We'll reply within two hours.";
          }
          form.reset();
        }).catch(function () {
          if (note) {
            note.className = "form-note is-error";
            note.textContent = "Something went wrong. Please email " + (cfg.email || "") + " directly.";
          }
        });
      } else {
        var subject = cfg.formSubject || "Website inquiry";
        var body = [
          "Name: " + name,
          "Email: " + email,
          "Phone: " + (phone || "—"),
          "Topic: " + (topic || "General"),
          "",
          message,
        ].join("\n");
        window.location.href =
          "mailto:" + (cfg.email || "") + "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        if (note) {
          note.className = "form-note is-success";
          note.textContent = "Thanks, " + name + " — your email app should open with your message ready to send.";
        }
      }
    });
  }

  /* ---------- newsletter (demo handler) ---------- */
  var nlForm = doc.querySelector("[data-newsletter-form]");
  if (nlForm) {
    var nlNote = nlForm.querySelector(".newsletter-note");
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = nlForm.querySelector("input[type=email]");
      if (!input || !/\S+@\S+\.\S+/.test(input.value)) {
        input && input.focus();
        return;
      }
      var success = (C.footer && C.footer.newsletterSuccess) || "Subscribed — see you next month.";
      input.value = "";
      input.placeholder = success;
      input.setAttribute("disabled", "disabled");
      var btn = nlForm.querySelector("button");
      if (btn) {
        btn.textContent = "✓";
        btn.setAttribute("disabled", "disabled");
      }
      if (nlNote) {
        nlNote.textContent = success;
        nlNote.setAttribute("aria-live", "polite");
      }
    });
  }

  /* ---------- back to top ---------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- homepage search bar → listings page with query params ---------- */
  var searchForm = doc.querySelector("[data-search-form]");
  if (searchForm) {
    var statusInput = searchForm.querySelector("[name=status]");
    searchForm.querySelectorAll("[data-search-status]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var v = chip.getAttribute("data-search-status");
        if (statusInput) statusInput.value = v;
        searchForm.querySelectorAll("[data-search-status]").forEach(function (c) {
          var active = c === chip;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var area = searchForm.querySelector("[name=area]").value;
      var price = searchForm.querySelector("[name=price]").value;
      var status = statusInput ? statusInput.value : "for-sale";
      var params = [];
      if (status !== "for-sale") params.push("status=" + encodeURIComponent(status));
      if (area) params.push("area=" + encodeURIComponent(area));
      if (price && price !== "all") params.push("price=" + encodeURIComponent(price));
      window.location.href = "listings.html" + (params.length ? "?" + params.join("&") : "");
    });
  }

  /* ---------- listings page: apply ?status= ?area= ?price= deep links ---------- */
  if (grid) {
    (function applyParams() {
      var q = location.search;
      if (!q) return;
      var get = function (k) {
        var m = q.match(new RegExp("[?&]" + k + "=([^&]+)"));
        return m ? decodeURIComponent(m[1]) : null;
      };
      var status = get("status");
      if (status) {
        var chip = doc.querySelector('[data-filter-status="' + status + '"]');
        if (chip) chip.click();
      }
      var area = get("area");
      if (area && areaSel) {
        areaSel.value = area;
        areaSel.dispatchEvent(new Event("change"));
      }
      var price = get("price");
      if (price && priceSel) {
        priceSel.value = price;
        priceSel.dispatchEvent(new Event("change"));
      }
    })();
  }
})();
