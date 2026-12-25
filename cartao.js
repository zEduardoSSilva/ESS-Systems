// Peças de um sistema usadas em dois lugares: pelo gerar-pagina.js, que deixa tudo
// escrito nas páginas publicadas, e pelo navegador, no modo de edição.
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

  // Código de barras de verdade (Code 39) com o nome da página do sistema.
  // Cada letra: 9 barras e espaços alternados, 1 = larga.
  const C39 = { 0: "000110100", 1: "100100001", 2: "001100001", 3: "101100000", 4: "000110001", 5: "100110000",
    6: "001110000", 7: "000100101", 8: "100100100", 9: "001100100", A: "100001001", B: "001001001", C: "101001000",
    D: "000011001", E: "100011000", F: "001011000", G: "000001101", H: "100001100", I: "001001100", J: "000011100",
    K: "100000011", L: "001000011", M: "101000010", N: "000010011", O: "100010010", P: "001010010", Q: "000000111",
    R: "100000110", S: "001000110", T: "000010110", U: "110000001", V: "011000001", W: "111000000", X: "010010001",
    Y: "110010000", Z: "011010000", "-": "010000101", "*": "010010100" };
  function codigo(nome) {
    let y = 0, barras = "";
    for (const letra of `*${nome.toUpperCase()}*`) {
      [...C39[letra]].forEach((larga, i) => {
        const t = larga === "1" ? 3 : 1;
        if (i % 2 === 0) barras += `M0 ${y}h64v${t}H0z`;
        y += t;
      });
      y += 1;
    }
    return `<svg viewBox="0 0 64 ${y - 1}" preserveAspectRatio="none"><path d="${barras}"/></svg>`;
  }

  globalThis.pecas = { texto, endereco, titulo, etiquetas, tecnologias, pagina, whatsapp };

  globalThis.cartaoSistema = (s) => {
    const link = endereco(s.link);
    const imagem = endereco(s.imagem, { local: true });
    const zap = whatsapp(s);
    // Sem endereço público, o botão chama no WhatsApp ou leva ao contato.
    const acao = link
      ? `<a class="system__link" href="${texto(link)}" target="_blank" rel="noopener">Acessar o sistema</a>`
      : `<a class="system__link" href="${zap ? texto(zap) : "#contato"}"${zap ? ' target="_blank" rel="noopener"' : ""} aria-label="Pedir demonstração: ${texto(titulo(s))}">Pedir demonstração</a>`;
    return `<article class="system">
<div class="system__body">
<div class="system__top">${etiquetas(s) ? `<p class="system__kind">${etiquetas(s)}</p>\n` : ""}<h3>${texto(titulo(s))}</h3>
${titulo(s) !== s.nome ? `<p class="system__name">${texto(s.nome)}</p>` : ""}</div>
<p class="system__problem"><span>De</span>${texto(s.problema)}</p>
<p class="system__solution"><span>Para</span>${texto(s.solucao)}</p>
<div class="system__foot"><p class="system__actions"><a class="system__link" href="sistemas/${pagina(s)}.html" aria-label="Ver detalhes: ${texto(titulo(s))}">Ver detalhes</a>
${acao}</p>
<ul class="tags" aria-label="Tecnologias">${tecnologias(s)}</ul></div>
${imagem ? `<img class="system__shot" src="${texto(imagem)}" alt="Tela do sistema ${texto(titulo(s))}" loading="lazy">` : ""}
</div>
<div class="system__code" aria-hidden="true">${codigo(pagina(s))}</div>
</article>`;
  };
})();
