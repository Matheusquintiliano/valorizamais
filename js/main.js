/* ==========================================================
   CONFIGURAÇÃO - única coisa que precisa ser editada
   ----------------------------------------------------------
   WHATSAPP_NUMBER: DDI + DDD + número, só dígitos.
   Exemplo: "5561991234567" (55 = Brasil, 61 = DDD de Brasília)
   ========================================================== */
const WHATSAPP_NUMBER = "5561996801296"; // <- trocar pelo número real

(function () {
  "use strict";

  /* ---------- Links do WhatsApp ---------- */
  var numberIsValid = /^\d{12,13}$/.test(WHATSAPP_NUMBER);

  if (!numberIsValid) {
    console.warn("[VALORIZA] Configure WHATSAPP_NUMBER em js/main.js (somente dígitos, com DDI e DDD).");
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var msg = encodeURIComponent(el.getAttribute("data-wa"));
    if (numberIsValid) {
      el.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + msg;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      // Número ainda não configurado: não abre um link quebrado; leva ao bloco de contato.
      el.href = "#contato";
    }
  });

  /* ---------- Cabeçalho: sombra ao rolar ---------- */
  var header = document.querySelector(".header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("menu");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("no-scroll", open);
  }
  btn.addEventListener("click", function () {
    setMenu(btn.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Aparecer ao rolar ---------- */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Ano do rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
