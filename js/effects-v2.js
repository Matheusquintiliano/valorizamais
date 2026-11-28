/* ==========================================================
   Efeitos de rolagem da versão 2
   - barra de progresso no topo
   - conteúdo do hero some suavemente (fade + leve subida) ao rolar
   - cabeçalho fica "sólido" quando o menu mobile está aberto
   Carregado só em index-v2.html (a versão 1 não usa este arquivo).
   ========================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar = document.querySelector(".progress span");
  var heroInner = document.querySelector(".hero__inner");
  var cue = document.querySelector(".scroll-cue");
  var hero = document.querySelector(".hero");
  var header = document.querySelector(".header");
  var menuBtn = document.querySelector(".menu-btn");

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;

    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
    }

    if (!reduce && hero && heroInner) {
      // 0 no topo -> 1 quando já rolou ~60% da altura do hero
      var p = clamp(y / (hero.offsetHeight * 0.6), 0, 1);
      var eased = p * p * (3 - 2 * p); // smoothstep
      heroInner.style.opacity = String(1 - eased);
      heroInner.style.transform = "translate3d(0," + (-eased * 48).toFixed(1) + "px,0) scale(" + (1 - eased * 0.04).toFixed(4) + ")";
      if (cue) cue.style.opacity = String(clamp(1 - p * 3, 0, 1));
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  // Menu mobile aberto: cabeçalho com fundo sólido para o painel ficar legível
  if (header && menuBtn && "MutationObserver" in window) {
    new MutationObserver(function () {
      header.classList.toggle("is-solid", menuBtn.getAttribute("aria-expanded") === "true");
    }).observe(menuBtn, { attributes: true, attributeFilter: ["aria-expanded"] });
  }
})();
