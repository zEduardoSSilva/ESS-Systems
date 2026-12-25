// Escreve os sistemas do sistemas.js dentro do index.html, para o Google e
// outros robôs lerem a lista sem JavaScript. Roda sozinho no Dockerfile.
// Uso: node gerar-pagina.js <pasta de saída>
const fs = require("node:fs");
const path = require("node:path");

globalThis.window = globalThis;
require("./sistemas.js");
require("./cartao.js");

const MARCA = '<div class="systems" id="lista-sistemas"></div>';
const saida = process.argv[2];
if (!saida) throw new Error("Informe a pasta de saída.");
if (!Array.isArray(window.SISTEMAS)) throw new Error("O sistemas.js não tem uma lista de sistemas.");

const pagina = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
if (!pagina.includes(MARCA)) throw new Error("Não achei a lista de sistemas no index.html.");

const cards = window.SISTEMAS.map(cartaoSistema).join("\n");
fs.mkdirSync(saida, { recursive: true });
// Função no replace: um "$" no texto de um sistema não vira comando.
fs.writeFileSync(path.join(saida, "index.html"),
  pagina.replace(MARCA, () => MARCA.replace("></div>", `>\n${cards}\n</div>`)));
