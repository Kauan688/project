/* ====================================
   SCRIPT.JS — Bolo de Cenoura
   Interatividade da página de receita
==================================== */

/* ---------- TABS ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.steps-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = this.getAttribute('data-tab');

      // Atualiza classes dos botões
      tabs.forEach(function (t) {
        t.classList.remove('tab--active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('tab--active');
      this.setAttribute('aria-selected', 'true');

      // Exibe o painel correto
      panels.forEach(function (panel) {
        panel.classList.remove('steps-panel--active');
      });

      const activePanel = document.getElementById('tab-' + target);
      if (activePanel) {
        activePanel.classList.add('steps-panel--active');
      }
    });
  });


  /* ---------- ANIMAÇÃO DE ENTRADA (Intersection Observer) ---------- */
  const animateTargets = document.querySelectorAll(
    '.step-item, .ingredient-card, .tip-card, .intro-image-wrap, .intro-text'
  );

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animateTargets.forEach(function (el, index) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.55s ease ' + index * 0.07 + 's, transform 0.55s ease ' + index * 0.07 + 's';
    observer.observe(el);
  });


  /* ---------- SMOOTH SCROLL para links âncora ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});


/* ---------- BOTÃO BOM APETITE ---------- */
function mostrarMensagem() {
  // Mensagem de alerta obrigatória conforme o critério
  alert('Bom apetite! Prepare o café! ☕🎂');

  // Também exibe mensagem inline na página
  const msgEl = document.getElementById('mensagem-apetite');
  if (!msgEl) return;

  const mensagens = [
    '☕ Bom apetite! Prepare o café!',
    '🎂 Aproveite cada fatia com carinho!',
    '🥕 Uma receita feita com amor vale mais!',
    '🍫 O chocolate agradece pela parceria!'
  ];

  const randomMsg = mensagens[Math.floor(Math.random() * mensagens.length)];
  msgEl.textContent = randomMsg;

  // Animação: remove classe, força reflow, re-adiciona
  msgEl.classList.remove('visible');
  void msgEl.offsetWidth; // reflow
  msgEl.classList.add('visible');

  // Efeito no botão
  const btn = document.getElementById('btnBomApetite');
  if (btn) {
    btn.textContent = '🎉 Bom apetite!';
    btn.style.background = 'linear-gradient(135deg, #6B3A1F, #3D1C02)';

    setTimeout(function () {
      btn.innerHTML = '<span class="cta-button__icon">☕</span> Bom Apetite!';
      btn.style.background = '';
    }, 3000);
  }
}
