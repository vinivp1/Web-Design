// script.js — Cafeteria Raiz
// Pequeno script de interação: alterna o menu mobile.
// Mantido enxuto e sem dependências externas para não prejudicar
// a velocidade de carregamento (fator de SEO / Core Web Vitals).

const toggle = document.getElementById('navToggle');
const nav = document.querySelector('.primary-nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.style.display === 'block';
  nav.style.display = isOpen ? 'none' : 'block';
  toggle.setAttribute('aria-expanded', String(!isOpen));
});
