// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu no celular
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// O modo de edição saiu do site: apaga a chave do GitHub que ele guardava neste navegador.
try { localStorage.removeItem("ess-github-token"); } catch {}
