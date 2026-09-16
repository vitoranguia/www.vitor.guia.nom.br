/* ============================================================
   Vitor Guia — Scripts mínimos
   Navegação, scrollspy e componentes ficam por conta do Bootstrap.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // Ano automático no rodapé
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  // Sombra sutil na navbar ao rolar a página
  const navbar = document.getElementById("mainNav");
  if (navbar) {
    const aoRolar = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
  }
});
