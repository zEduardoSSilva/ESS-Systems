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

// Painel do hero: os passos do pedido se completam um a um, uma única vez
const steps = document.querySelectorAll(".flow__steps li");
if (document.documentElement.classList.contains("js")) {
  steps.forEach((li, i) => {
    setTimeout(() => li.classList.add("is-done"), 500 + i * 700);
  });
}
