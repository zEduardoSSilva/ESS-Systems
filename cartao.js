// Peças de um sistema. O gerar-pagina.js usa na montagem para escrever os cards e as páginas.
(() => {
  const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const texto = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => TROCAS[c]);

  // Só aceita http, https e, para imagens, caminhos do próprio site.
  function endereco(url, { local = false } = {}) {
    const limpo = String(url ?? "").trim();
    if (!limpo) return "";
    if (/^https?:\/\//i.test(limpo)) return limpo;
    return local && !/^[a-z][a-z0-9+.-]*:/i.test(limpo) ? limpo : "";
  }

  const titulo = (s) => s.titulo || s.nome;
  const etiquetas = (s) => [s.segmento, s.situacao].filter(Boolean).map(texto).join(" · ");
  const tecnologias = (s) => (s.tecnologias || []).map((t) => `<li>${texto(t)}</li>`).join("");

  // Nome do arquivo da página: o campo "pagina" ou, sem ele, o nome sem acento nem espaço.
  const pagina = (s) => String(s.pagina || s.nome).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const whatsapp = (s) => linkWhatsApp(`Oi, Eduardo! Vi “${titulo(s)}” no seu site e quero saber mais.`);

  globalThis.pecas = { texto, endereco, titulo, etiquetas, tecnologias, pagina, whatsapp };

  globalThis.cartaoSistema = (s) => {
    const link = endereco(s.link);
    const imagem = endereco(s.imagem, { local: true });
    const zap = whatsapp(s);
    // Sem endereço público, o botão chama no WhatsApp ou leva ao contato.
    const acao = link
      ? `<a class="system__link" href="${texto(link)}" target="_blank" rel="noopener">Acessar o sistema</a>`
      : `<a class="system__link" href="${zap ? texto(zap) : "#contato"}"${zap ? ' target="_blank" rel="noopener"' : ""} aria-label="Pedir demonstração: ${texto(titulo(s))}">Pedir demonstração</a>`;
    return `<article class="system${s.desenho || imagem ? "" : " system--plain"}" id="s-${pagina(s)}">
${imagem
    ? `<figure class="system__shot"><img src="${texto(imagem)}" alt="Tela do ${texto(titulo(s))}" loading="lazy">${s.telasNota ? `<figcaption>${texto(s.telasNota)}</figcaption>` : ""}</figure>`
    : s.desenho ? `<img class="system__draw" src="assets/planta/${texto(s.desenho)}.svg" alt="" loading="lazy" width="660" height="740">` : ""}
<div class="system__body">
${etiquetas(s) ? `<p class="system__kind">${etiquetas(s)}</p>\n` : ""}<h3>${texto(titulo(s))}</h3>
${titulo(s) !== s.nome ? `<p class="system__name">${texto(s.nome)}</p>\n` : ""}<p class="system__problem"><span>O problema</span>${texto(s.problema)}</p>
<p class="system__solution"><span>A solução</span>${texto(s.solucao)}</p>
<p class="system__actions"><a class="btn btn--dark" href="sistemas/${pagina(s)}.html" aria-label="Ver detalhes: ${texto(titulo(s))}">Ver detalhes</a>
${acao}</p>
<ul class="tags" aria-label="Tecnologias">${tecnologias(s)}</ul>
</div>
</article>`;
  };
})();
