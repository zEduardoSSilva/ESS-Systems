// Pedido de orçamento: três respostas viram uma mensagem pronta no WhatsApp.
// Nada é guardado no site. Sem número real no site.js, a seção não aparece.
(() => {
  const secao = document.getElementById("orcamento");
  if (!secao || !linkWhatsApp("teste")) return;
  secao.hidden = false;

  const form = document.getElementById("form-orcamento");
  const enviar = document.getElementById("orcamento-enviar");
  const previa = document.getElementById("orcamento-previa");

  function atualizar() {
    const d = new FormData(form);
    const [ramo, problema, hoje] = ["ramo", "problema", "hoje"].map((c) => (d.get(c) || "").trim());
    const mensagem = ["Oi, Eduardo! Quero um orçamento.", ramo && `Ramo: ${ramo}`,
      problema && `O que preciso resolver: ${problema}`, hoje && `Hoje controlo com: ${hoje}`].filter(Boolean).join("\n");
    previa.textContent = mensagem;
    enviar.href = linkWhatsApp(mensagem);
  }

  // No celular o botão fixo cobriria as perguntas: ele some enquanto a seção está na tela.
  const fixo = document.querySelector(".zap");
  if (fixo) new IntersectionObserver(([e]) => { fixo.hidden = e.isIntersecting; }).observe(secao);

  form.addEventListener("input", atualizar);
  form.addEventListener("submit", (e) => { e.preventDefault(); enviar.click(); });
  enviar.addEventListener("click", (e) => { if (!form.reportValidity()) e.preventDefault(); });
  atualizar();
})();
