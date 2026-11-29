/* Pignada — scripts du site (toutes les pages). */
(function () {
  /* L'adresse Formspree se règle dans l'interface d'édition (Réglages du site).
     Vide : le formulaire ouvre la messagerie du visiteur. */
  var formEl = document.getElementById("contact-form");
  var FORM_ENDPOINT = (formEl && formEl.getAttribute("data-endpoint")) || "";

  /* Année du pied de page */
  document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Menu mobile */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".sr-only").textContent = open ? "Fermer le menu" : "Ouvrir le menu";
      toggle.querySelector("path").setAttribute("d", open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16");
    };
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
  }

  /* Comparateur avant / après (accueil) : s'anime une fois, quand il devient visible */
  var frame = document.getElementById("compare-frame");
  var range = document.getElementById("compare-range");
  if (frame && range) {
    var setPos = function (v) { frame.style.setProperty("--pos", v + "%"); };
    var touched = false;
    range.addEventListener("input", function () { touched = true; setPos(range.value); });
    range.addEventListener("pointerdown", function () { touched = true; });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      var from = 86, to = 50;
      setPos(from); range.value = from;
      var cmpIO = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        cmpIO.disconnect();
        var start = null;
        setTimeout(function () {
          requestAnimationFrame(function step(t) {
            if (touched) return;
            if (start === null) start = t;
            var p = Math.min((t - start) / 1400, 1);
            var v = from + (to - from) * (1 - Math.pow(1 - p, 3));
            setPos(v.toFixed(2));
            range.value = Math.round(v);
            if (p < 1) requestAnimationFrame(step);
          });
        }, 300);
      }, { threshold: 0.5 });
      cmpIO.observe(frame);
    }
  }

  /* Démonstrations dans le téléphone (accueil) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.demo-tabs [role="tab"]'));
  if (tabs.length) {
    var captions = document.querySelectorAll(".demo-caption [data-for]");
    var selectTab = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (on && panel.hidden) {
          panel.hidden = false;
          panel.scrollTop = 0;
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        } else if (!on) panel.hidden = true;
      });
      captions.forEach(function (a) { a.hidden = a.getAttribute("data-for") !== tab.getAttribute("aria-controls"); });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { selectTab(tab); });
      tab.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (j === null) return;
        e.preventDefault();
        selectTab(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  }

  /* Mini-sites de démonstration (accueil et pages par activité) */
  /* Bascule français / anglais */
  document.querySelectorAll(".dm-lang").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var site = btn.closest(".dm");
      var toEn = btn.getAttribute("aria-pressed") !== "true";
      site.querySelectorAll("[data-en]").forEach(function (el) {
        if (!el.hasAttribute("data-fr")) el.setAttribute("data-fr", el.textContent);
        el.textContent = el.getAttribute(toEn ? "data-en" : "data-fr");
      });
      site.setAttribute("lang", toEn ? "en" : "fr");
      btn.setAttribute("aria-pressed", toEn ? "true" : "false");
      btn.textContent = toEn ? "FR" : "EN";
      btn.title = toEn ? "Version française" : "English version";
    });
  });

  /* Choix d'un créneau (école de surf) */
  document.querySelectorAll(".dm-slots").forEach(function (group) {
    var book = group.parentNode.querySelector(".dm-book-slot");
    group.addEventListener("click", function (e) {
      var slot = e.target.closest(".dm-slot");
      if (!slot) return;
      group.querySelectorAll(".dm-slot").forEach(function (b) { b.setAttribute("aria-pressed", b === slot ? "true" : "false"); });
      if (book) book.disabled = false;
    });
  });


  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* En-tête : ombre légère dès qu'on fait défiler */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
  };
  var progress = document.querySelector(".read-progress span");
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu : met en évidence la section affichée (accueil) */
  var spyLinks = document.querySelectorAll('.site-nav a[href^="/#"]:not(.nav-cta)');
  if (hasIO && spyLinks.length && document.getElementById("accueil")) {
    var map = {};
    spyLinks.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute("href").slice(2));
      if (sec) map[sec.id] = a;
    });
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (a) a.classList.toggle("is-active", en.isIntersecting);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { spyIO.observe(document.getElementById(id)); });
  }

  /* Barre d'actions mobile : visible après le haut de page, masquée près du formulaire */
  var bar = document.querySelector(".mobile-bar");
  if (bar && hasIO) {
    var heroVisible = true, contactVisible = false;
    var update = function () { bar.classList.toggle("is-visible", !heroVisible && !contactVisible); };
    var top = document.querySelector(".hero, .page-hero, .article-head, .legal-head, .nf");
    var contact = document.getElementById("contact");
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === top) heroVisible = en.isIntersecting;
        if (en.target === contact) contactVisible = en.isIntersecting;
      });
      update();
    });
    if (top) barIO.observe(top); else heroVisible = false;
    if (contact) barIO.observe(contact);
    update();
  }

  /* Formulaire : pré-sélection du besoin */
  var select = document.getElementById("f-type");
  if (select) {
    var BESOINS = {
      creation: "Création d'un site",
      refonte: "Refonte d'un site existant",
      maintenance: "Maintenance ou hébergement",
      traduction: "Traduction en anglais",
      audit: "Audit gratuit de mon site"
    };
    var params = new URLSearchParams(window.location.search);
    var param = params.get("besoin");
    if (param && BESOINS[param]) select.value = BESOINS[param];

    /* Champ « site actuel » : utile seulement si un site existe déjà */
    var siteField = document.getElementById("field-site");
    var toggleSite = function () {
      if (siteField) siteField.hidden = select.value === "Création d'un site";
    };
    select.addEventListener("change", toggleSite);
    toggleSite();

    /* Résultat du diagnostic transmis par la page /diagnostic/ */
    var diag = params.get("diag");
    var msg = document.getElementById("f-message");
    if (diag && msg && !msg.value) {
      var parts = diag.split(":"), labels = [];
      try { labels = JSON.parse(document.getElementById("contact-form").getAttribute("data-diag") || "[]"); } catch (err) {}
      var weak = (parts[1] || "").split(",").filter(Boolean).map(function (n) { return labels[+n - 1]; }).filter(Boolean);
      msg.value = "Résultat de mon diagnostic : " + parts[0] + "." +
        (weak.length ? "\nJ'ai répondu « non » ou « je ne sais pas » à :\n- " + weak.join("\n- ") : "") +
        "\n\nMon activité : ";
    }
    document.querySelectorAll("[data-project]").forEach(function (btn) {
      btn.addEventListener("click", function () { select.value = btn.getAttribute("data-project"); toggleSite(); });
    });
  }

  /* Formulaire de contact */
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var emailTo = document.getElementById("contact-email").getAttribute("href").replace("mailto:", "");

  var submitBtn = form.querySelector('button[type="submit"]');

  /* Messages d'erreur sous chaque champ, affichés après un premier passage */
  var MESSAGES = {
    nom: "Indiquez votre nom.",
    email: "Indiquez une adresse email valide, par exemple nom@exemple.fr.",
    message: "Décrivez votre projet en quelques mots.",
    consentement: "Cochez cette case pour que je puisse vous répondre."
  };
  var fieldError = function (input) {
    var box = input.closest(".field, .consent");
    if (!box) return true;
    var err = box.querySelector(".field-error");
    var ok = input.checkValidity();
    if (!err) {
      err = document.createElement("p");
      err.className = "field-error";
      err.id = input.id ? input.id + "-err" : "err-" + input.name;
      box.appendChild(err);
    }
    err.textContent = ok ? "" : (MESSAGES[input.name] || "Ce champ est à compléter.");
    if (ok) { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
    else { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", err.id); }
    return ok;
  };
  form.querySelectorAll("[required]").forEach(function (input) {
    input.addEventListener("blur", function () { if (input.value || input.type === "checkbox") fieldError(input); });
    input.addEventListener(input.type === "checkbox" ? "change" : "input", function () {
      if (input.hasAttribute("aria-invalid")) fieldError(input);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    var firstInvalid = null;
    form.querySelectorAll("[required]").forEach(function (input) {
      if (!fieldError(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      status.textContent = "Merci de compléter les champs signalés.";
      status.classList.add("err");
      firstInvalid.focus();
      return;
    }
    var data = new FormData(form);

    /* Champ piège invisible : rempli uniquement par les robots */
    if (data.get("_gotcha")) {
      form.reset();
      status.textContent = "Demande envoyée. Je vous réponds rapidement.";
      status.classList.add("ok");
      return;
    }

    if (FORM_ENDPOINT) {
      data.append("_subject", "Demande de devis : " + data.get("besoin"));
      status.textContent = "Envoi en cours…";
      submitBtn.disabled = true;
      fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { "Accept": "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error();
          form.reset();
          status.textContent = "Demande envoyée. Je vous réponds rapidement.";
          status.classList.add("ok");
        })
        .catch(function () {
          status.textContent = "L'envoi n'a pas fonctionné. Écrivez-moi directement à " + emailTo + ".";
          status.classList.add("err");
        })
        .then(function () { submitBtn.disabled = false; });
      return;
    }

    var subject = "Demande de devis : " + data.get("besoin");
    var body =
      "Nom : " + data.get("nom") + "\n" +
      "Établissement : " + (data.get("etablissement") || "-") + "\n" +
      "Email : " + data.get("email") + "\n" +
      "Téléphone : " + (data.get("telephone") || "-") + "\n" +
      "Besoin : " + data.get("besoin") + "\n" +
      "Site actuel : " + (data.get("site_actuel") || "-") + "\n\n" +
      data.get("message");
    window.location.href = "mailto:" + emailTo + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Votre messagerie s'ouvre avec la demande prête à envoyer.";
    status.classList.add("ok");
  });
})();
