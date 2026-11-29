/* Pignada — diagnostic gratuit (page /diagnostic/). Tout se passe dans le navigateur. */
(function () {
  var form = document.getElementById("diag");
  if (!form) return;
  var items = Array.prototype.slice.call(form.querySelectorAll(".diag-q"));
  var total = items.length;
  var bar = document.getElementById("diag-bar");
  var count = document.getElementById("diag-count");
  var none = document.getElementById("diag-none");
  var result = document.getElementById("diag-result");

  var answered = function () {
    return items.filter(function (li) { return li.querySelector("input:checked"); }).length;
  };
  var refresh = function () {
    var n = answered();
    bar.style.transform = "scaleX(" + n / total + ")";
    count.textContent = n + (n > 1 ? " réponses" : " réponse") + " sur " + total;
  };
  form.addEventListener("change", function (e) {
    if (e.target === none) {
      form.classList.toggle("is-nosite", none.checked);
      return;
    }
    var li = e.target.closest(".diag-q");
    if (li) li.classList.remove("is-missing");
    refresh();
  });

  var esc = function (s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var cta = document.getElementById("diag-cta");
    var advice = document.getElementById("diag-advice");
    advice.innerHTML = "";

    if (none.checked) {
      document.getElementById("diag-score").textContent = "0";
      document.getElementById("diag-title").textContent = "Pas encore de site : c'est le bon moment";
      document.getElementById("diag-text").textContent = "Vos clients vous cherchent sur Google et sur leur téléphone. Une simple page bien faite, avec vos horaires, votre accès et un bouton d'appel, change déjà beaucoup de choses.";
      advice.innerHTML = '<li><a href="/services/creation-site-vitrine.html">La création de site vitrine</a></li><li><a href="/conseils/fiche-google-commerce.html">Créer d\'abord votre fiche Google</a></li>';
      cta.textContent = "Demander un devis gratuit";
      cta.href = "/?besoin=creation#contact";
      show();
      return;
    }

    var missing = items.filter(function (li) { return !li.querySelector("input:checked"); });
    items.forEach(function (li) { li.classList.toggle("is-missing", missing.indexOf(li) !== -1); });
    if (missing.length) {
      count.textContent = "Encore " + missing.length + (missing.length > 1 ? " questions" : " question") + " sans réponse.";
      missing[0].querySelector("input").focus();
      return;
    }

    var score = 0, weak = [];
    items.forEach(function (li, i) {
      var v = li.querySelector("input:checked").value;
      if (v === "1") score++;
      else weak.push({ i: i + 1, li: li, unsure: v === "?" });
    });

    document.getElementById("diag-score").textContent = score;
    var title, text;
    if (score >= 9) { title = "Votre site est en très bonne forme"; text = "Bravo : l'essentiel est là. Quelques détails peuvent encore faire la différence."; }
    else if (score >= 6) { title = "De bonnes bases, quelques points à travailler"; text = "Votre site fait le travail, mais plusieurs points vous font sans doute perdre des clients. Les voici, du plus simple au plus utile."; }
    else { title = "Votre site vous fait probablement perdre des clients"; text = "Plusieurs points importants manquent. Bonne nouvelle : la plupart se corrigent rapidement, et une refonte peut tout régler d'un coup."; }
    document.getElementById("diag-title").textContent = title;
    document.getElementById("diag-text").textContent = text;

    advice.innerHTML = weak.map(function (w) {
      var q = w.li.querySelector("legend").textContent;
      return "<li><strong>" + esc(q) + (w.unsure ? " <em>(à vérifier)</em>" : "") + "</strong><p>" + esc(w.li.getAttribute("data-conseil")) +
        ' <a href="' + esc(w.li.getAttribute("data-lien")) + '">' + esc(w.li.getAttribute("data-lien-texte")) + "</a></p></li>";
    }).join("");

    cta.textContent = "Demander un audit gratuit";
    cta.href = "/?besoin=audit&diag=" + encodeURIComponent(score + "/" + total + (weak.length ? ":" + weak.map(function (w) { return w.i; }).join(",") : "")) + "#contact";
    show();
  });

  function show() {
    result.hidden = false;
    result.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    result.focus({ preventScroll: true });
  }

  document.getElementById("diag-reset").addEventListener("click", function () {
    form.reset();
    form.classList.remove("is-nosite");
    items.forEach(function (li) { li.classList.remove("is-missing"); });
    result.hidden = true;
    refresh();
    form.scrollIntoView({ block: "start" });
  });
  refresh();
})();
