/* Wires the Buy buttons from store-config.js.
 * Without script, every Buy link is already a "notify me" email, so nothing breaks. */
(function () {
  var cfg = window.STORE;
  if (!cfg) return;
  var lemonLoaded = false;

  function loadLemon() {
    if (lemonLoaded) return;
    lemonLoaded = true;
    var s = document.createElement("script");
    s.src = "https://app.lemonsqueezy.com/js/lemon.js";
    s.defer = true;
    s.onload = function () { if (window.createLemonSqueezy) window.createLemonSqueezy(); };
    document.head.appendChild(s);
  }

  document.querySelectorAll("[data-product]").forEach(function (card) {
    var id = card.getAttribute("data-product");
    var p = cfg.products[id];
    if (!p) return;
    var buy = card.querySelector("[data-buy]");
    var note = card.querySelector("[data-buy-note]");
    var price = card.querySelector("[data-price]");
    if (!buy || !p.sellable) return;

    if (cfg.live && p.checkout) {
      buy.href = p.checkout + (p.checkout.indexOf("?") > -1 ? "&" : "?") + "embed=1";
      buy.classList.add("lemonsqueezy-button");
      buy.textContent = "Buy the " + p.edition + " edition";
      if (price && p.price) price.textContent = p.price;
      if (note) note.textContent = "Your license key and download link arrive by email right after checkout. The key unlocks the " + p.edition + " edition.";
      loadLemon();
    }
  });
})();
