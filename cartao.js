// Desenho do card de um sistema. O navegador usa no modo de edição e o
// gerar-pagina.js usa para deixar os cards escritos no index.html publicado.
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

  globalThis.cartaoSistema = (s) => {
    const titulo = s.titulo || s.nome;
    const link = endereco(s.link);
    const imagem = endereco(s.imagem, { local: true });
    const etiquetas = [s.segmento, s.situacao].filter(Boolean);
    return `<article class="system">
<div class="system__body">
${etiquetas.length ? `<p class="system__kind">${etiquetas.map(texto).join(" · ")}</p>\n` : ""}<h3>${texto(titulo)}</h3>
${titulo !== s.nome ? `<p class="system__name">${texto(s.nome)}</p>\n` : ""}<p class="system__problem"><span>O problema</span>${texto(s.problema)}</p>
<p class="system__solution"><span>A solução</span>${texto(s.solucao)}</p>
<ul class="tags" aria-label="Tecnologias">${(s.tecnologias || []).map((t) => `<li>${texto(t)}</li>`).join("")}</ul>
${link
    ? `<a class="system__link" href="${texto(link)}" target="_blank" rel="noopener">Acessar o sistema</a>`
    // Sem endereço público, o botão leva ao contato em vez de abrir um link.
    : `<a class="system__link" href="#contato" aria-label="Pedir demonstração: ${texto(titulo)}">Pedir demonstração</a>`}
</div>
${imagem
    ? `<img class="system__shot" src="${texto(imagem)}" alt="Tela do sistema ${texto(titulo)}" loading="lazy">`
    : `<div class="system__shot system__shot--empty" role="img" aria-label="Espaço reservado para print do sistema"><span>Print em breve</span></div>`}
</article>`;
  };
})();
