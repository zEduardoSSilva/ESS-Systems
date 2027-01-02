// Monta o site publicado a partir do sistemas.js e do site.js. Roda sozinho no Dockerfile.
//   index.html         com os sistemas já escritos, para o Google ler sem JavaScript
//   sistemas/*.html    uma página para cada sistema (modelo em sistema.html)
//   404.html, sitemap.xml e robots.txt
// Uso: node gerar-pagina.js <pasta de saída>
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

globalThis.window = globalThis;
require("./site.js");
require("./sistemas.js");
require("./cartao.js");
const planta = require("./planta.js");
const { texto, endereco, titulo, etiquetas, tecnologias, pagina, whatsapp } = pecas;

const saida = process.argv[2];
if (!saida) throw new Error("Informe a pasta de saída.");
const sistemas = window.SISTEMAS;
if (!Array.isArray(sistemas)) throw new Error("O sistemas.js não tem uma lista de sistemas.");
const base = SITE.endereco.replace(/\/+$/, "");
if (!/^https:\/\/[^/]+$/.test(base)) throw new Error("O endereço no site.js precisa ser como https://exemplo.com.br");

const nomes = sistemas.map(pagina);
nomes.forEach((n, i) => {
  if (!n) throw new Error(`O sistema ${i + 1} está sem nome.`);
  if (nomes.indexOf(n) !== i) throw new Error(`Dois sistemas usam a mesma página: ${n}.`);
});

const ler = (arquivo) => fs.readFileSync(path.join(__dirname, arquivo), "utf8");
// Cada arquivo leva a marca do próprio conteúdo no endereço (styles.css?v=1a2b3c4d). Quando ele muda,
// o endereço muda junto, e ninguém vê a página nova com o visual antigo guardado no navegador.
const PROPRIOS = /((?:href|src|content)="(?:https:\/\/[^"/]+\/|\.\.\/|\/)?)(styles\.css|(?:site|script|orcamento)\.js|assets\/(?:favicon\.svg|capa\.png|eduardo\.jpg|capas\/[a-z0-9-]+\.png))"/g;
const marca = (arquivo) => crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, arquivo))).digest("hex").slice(0, 8);
const comMarca = (html) => html.replace(PROPRIOS, (_, antes, arquivo) => `${antes}${arquivo}?v=${marca(arquivo)}"`)
  // Desenhos e telas ficam guardados por um dia no navegador: a marca também vale para eles.
  .replace(/(src|href)="((?:\.\.\/|\/)?)(assets\/(?:planta|telas)\/[\w-]+\.(?:svg|webp))"/g,
    (_, atributo, antes, arquivo) => `${atributo}="${antes}${arquivo}?v=${marca(arquivo.includes("/planta/") ? "planta.js" : arquivo)}"`);

function gravar(arquivo, conteudo) {
  if (arquivo.endsWith(".html")) conteudo = comMarca(conteudo);
  const destino = path.join(saida, arquivo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, conteudo);
}
// Troca {{campo}} pelo valor. Um campo sem valor definido para a montagem.
const preencher = (modelo, campos) => modelo.replace(/\{\{(\w+)\}\}/g, (_, c) => {
  if (!(c in campos)) throw new Error(`Falta o campo ${c}.`);
  return campos[c];
});
// "<" escapado: um texto não consegue fechar a tag script.
const dados = (o) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c")}</script>`;
const fixo = (link) => link ? `<a class="zap" href="${texto(link)}" target="_blank" rel="noopener">Chamar no WhatsApp</a>` : "";

/* Contatos do site.js: só entra o que estiver preenchido de verdade */
const zapGeral = linkWhatsApp("Oi, Eduardo! Vi o site da Nexus Systems e quero conversar sobre um projeto.");
const email = /^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(SITE.email || "") ? SITE.email : "";
const linkedin = /^https:\/\/([a-z]+\.)?linkedin\.com\/(in|company)\/[^\s"<>]+$/.test(SITE.linkedin || "") ? SITE.linkedin : "";
const telefone = SITE.whatsapp.replace(/\D/g, "").replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
const usuario = (url) => url.replace(/\/+$/, "").split("/").pop();
const contatos = [
  zapGeral && ["WhatsApp", zapGeral, telefone],
  email && ["E-mail", `mailto:${email}`, email],
  linkedin && ["LinkedIn", linkedin, usuario(linkedin)],
  endereco(SITE.github) && ["GitHub", SITE.github, usuario(SITE.github)],
].filter(Boolean).map(([nome, url, rotulo]) =>
  `<li><a href="${texto(url)}"${url.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}><span>${nome}</span>${texto(rotulo)}</a></li>`).join("");
const contatoTexto = zapGeral || email
  ? "Conte em poucas linhas o que hoje dá trabalho na sua empresa. Respondo em até um dia útil."
  : "O WhatsApp e o e-mail entram aqui em breve.";

/* Página inicial */
const MARCA = '<div class="systems" id="lista-sistemas"></div>';
const inicial = ler("index.html");
if (!inicial.includes(MARCA)) throw new Error("Não achei a lista de sistemas no index.html.");
gravar("index.html", preencher(inicial, {
  endereco: base,
  planta: planta.planta().svg,
  dados: dados({
    "@type": "Organization", name: "Nexus Systems", url: `${base}/`, logo: `${base}/assets/capa.png`,
    description: "Sistemas sob medida para empresas.",
  }),
  contatos, contatoTexto, fixo: fixo(zapGeral),
}).replace(MARCA, () => MARCA.replace("></div>", `>\n${sistemas.map(cartaoSistema).join("\n")}\n</div>`)));

/* Desenho de cada estação */
gravar("assets/planta/vazia.svg", planta.vazia());
planta.desenhos.forEach((d) => gravar(`assets/planta/${d}.svg`, planta.estacao(d)));
sistemas.forEach((s) => {
  if (s.desenho && !planta.desenhos.includes(s.desenho)) throw new Error(`Não existe o desenho ${s.desenho}.`);
});

/* Uma página para cada sistema */
const modelo = ler("sistema.html");
const secao = (nome, conteudo, id) => `<section class="section"${id ? ` id="${id}"` : ""}><div class="wrap"><h2>${nome}</h2>${conteudo}</div></section>`;
const imagemDaPagina = (url) => /^https?:/i.test(url) ? url : `../${url.replace(/^\/+/, "")}`;

sistemas.forEach((s, i) => {
  const url = `${base}/sistemas/${nomes[i]}.html`;
  const link = endereco(s.link);
  const zap = whatsapp(s);
  const contato = zap || "../index.html#contato";
  const externo = zap ? ' target="_blank" rel="noopener"' : "";
  // Telas: o campo "telas" aceita [{ "imagem", "legenda", "largura", "altura", "menor" }]; sem ele, usa o print do card.
  const telas = (s.telas || [{ imagem: s.imagem, legenda: "" }])
    .map((t) => ({ ...t, imagem: endereco(t.imagem, { local: true }) })).filter((t) => t.imagem);

  gravar(`sistemas/${nomes[i]}.html`, preencher(modelo, {
    titulo: texto(titulo(s)), solucao: texto(s.solucao), problema: texto(s.problema),
    depois: texto(s.depois || s.solucao), url, endereco: base, tecnologias: tecnologias(s),
    etiquetas: etiquetas(s) ? `<p class="system__kind">${etiquetas(s)}</p>` : "",
    nome: titulo(s) !== s.nome ? `<p>Nome original: ${texto(s.nome)}. Feito com:</p>` : "",
    chamada: texto(s.chamada || s.depois || s.solucao),
    // Imagem que aparece quando o endereço desta página é enviado no WhatsApp ou nas redes.
    capa: fs.existsSync(path.join(__dirname, `assets/capas/${nomes[i]}.png`)) ? `assets/capas/${nomes[i]}.png` : "assets/capa.png",
    desenho: s.desenho ? `<img class="detail__draw" src="../assets/planta/${texto(s.desenho)}.svg" alt="">` : "",
    acoes: `<a class="btn btn--primary" href="${texto(contato)}"${externo}>${link ? "Quero um sistema assim" : "Pedir demonstração"}</a>`
      + (telas.length ? '<a class="btn btn--ghost" href="#telas">Ver as telas</a>' : "")
      + (link ? `<a class="btn btn--ghost" href="${texto(link)}" target="_blank" rel="noopener">Acessar o sistema</a>` : ""),
    diaADia: s.diaADia?.length ? secao("No dia a dia", `<ol class="steps">${s.diaADia.map((d) =>
      `<li><h3>${texto(d.titulo)}</h3><p>${texto(d.texto)}</p></li>`).join("")}</ol>`) : "",
    // Exemplo de mensagens, sempre com dados inventados: "de" é "cliente" ou "sistema".
    conversa: s.conversa ? `<section class="section section--console"><div class="wrap talk"><div><h2>${texto(s.conversa.titulo)}</h2><p>Exemplo com dados inventados.</p></div><ul class="talk__list">${s.conversa.mensagens.map((m, k, todas) =>
      `<li${m.de === "cliente" ? ' class="talk__client"' : ""}>${todas[k - 1]?.de === m.de ? "" : `<span class="talk__who">${m.de === "cliente" ? "Você" : texto(titulo(s))}</span>`}${texto(m.texto)}</li>`).join("")}</ul></div></section>` : "",
    // Sem número: abre o WhatsApp de quem está na página para escolher o contato.
    enviar: texto(`https://wa.me/?text=${encodeURIComponent(`${titulo(s)}: ${s.chamada || s.depois || s.solucao}\n${base}/${nomes[i]}`)}`),
    convite: texto(s.convite || "Quer um sistema assim na sua empresa?"),
    // Cada função: o nome e uma frase que diz o que o cliente ganha com ela.
    recursos: s.recursos?.length ? `<ul class="checks">${s.recursos.map((r) => `<li>${texto(r.nome)}<span>${texto(r.texto)}</span></li>`).join("")}</ul>` : "",
    telas: telas.length ? secao("Telas", `${s.telasNota ? `<p>${texto(s.telasNota)}</p>` : ""}<div class="screens">${telas.map((t) =>
      `<figure${t.menor ? ' class="screens__half"' : ""}><a href="${texto(imagemDaPagina(t.imagem))}" target="_blank" rel="noopener"><img src="${texto(imagemDaPagina(t.imagem))}" alt="${texto(`${t.legenda || `Tela do ${titulo(s)}.`} Abre maior.`)}"${t.largura && t.altura ? ` width="${+t.largura}" height="${+t.altura}"` : ""} loading="lazy"></a>${t.legenda ? `<figcaption>${texto(t.legenda)}</figcaption>` : ""}</figure>`).join("")}</div>`, "telas") : "",
    resultado: s.resultado ? secao("Resultado", `<p class="hero__lead">${texto(s.resultado)}</p>`) : "",
    outros: sistemas.map((o, j) => j === i ? "" : `<li><a href="${nomes[j]}.html">${texto(titulo(o))}</a></li>`).join(""),
    contato: texto(contato), contatoExterno: externo, fixo: fixo(zap), ano: new Date().getFullYear(),
    dados: dados({
      "@type": "SoftwareApplication", name: titulo(s), alternateName: s.nome, url, description: s.solucao,
      applicationCategory: "BusinessApplication", operatingSystem: "Web",
      creator: { "@type": "Organization", name: "Nexus Systems", url: `${base}/` },
    }),
  }));
});

/* Página não encontrada */
gravar("404.html", ler("404.html"));

/* Para o Google */
const paginas = [`${base}/`, ...nomes.map((n) => `${base}/sistemas/${n}.html`)];
gravar("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${p}</loc></url>`).join("\n")}
</urlset>
`);
gravar("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
