// Desenhos em perspectiva da planta: uma estação para cada sistema.
// Só roda na montagem (gerar-pagina.js). Nada aqui é tela ou dado de sistema real.
const C = {
  piso: ["#a9adb0", "#7f8386", "#6a6e71"], base: ["#8d9194", "#696d70", "#575a5d"],
  metal: ["#f2f3f3", "#c3c6c8", "#9a9ea1"], maquina: ["#85898c", "#5d6164", "#46494c"],
  escuro: ["#3d4042", "#1d1f20", "#121314"], laranja: ["#ff9a63", "#ff6a1f", "#cf4d0c"],
  caixa: ["#f4f3f1", "#d3d2cf", "#aeadaa"], madeira: ["#e2deda", "#b9b4ae", "#98938d"],
};
const S = 10, COS = Math.cos(Math.PI / 6), n = (v) => +v.toFixed(1);
const P = (x, y, z) => `${n((x - y) * COS * S)},${n((x + y) * 0.5 * S - z * S)}`;
const face = (pts, cor, extra = "") => `<polygon points="${pts.map((p) => P(...p)).join(" ")}" fill="${cor}"${extra}/>`;
const linha = (pts, cor, w = 3) => `<polyline points="${pts.map((p) => P(...p)).join(" ")}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const topo = (x, y, z, dx, dy, cor) => face([[x, y, z], [x + dx, y, z], [x + dx, y + dy, z], [x, y + dy, z]], cor);
// Face da direita (x máximo) e da esquerda (y máximo)
const dir = (x, y, z, dy, dz, cor) => face([[x, y, z], [x, y + dy, z], [x, y + dy, z + dz], [x, y, z + dz]], cor);
const esq = (x, y, z, dx, dz, cor) => face([[x, y, z], [x + dx, y, z], [x + dx, y, z + dz], [x, y, z + dz]], cor);
const bloco = (x, y, z, dx, dy, dz, [t, e, d]) => esq(x, y + dy, z, dx, dz, e) + dir(x + dx, y, z, dy, dz, d) + topo(x, y, z + dz, dx, dy, t);
const caixa = (x, y, z, dx, dy, dz) => bloco(x, y, z, dx, dy, dz, C.caixa) + topo(x + dx * 0.4, y, z + dz, dx * 0.2, dy, "#ff6a1f")
  + esq(x + dx * 0.4, y + dy, z + dz * 0.65, dx * 0.2, dz * 0.35, "#ff6a1f");

const estacao = {
  // Porta-paletes com três níveis e um transelevador na frente
  logistica(x, y) {
    let s = bloco(x, y, 0, 42, 30, 1, C.base);
    const cheias = ["111101", "101111", "110110"];
    for (let i = 0; i < 4; i++) s += bloco(x + 2 + i * 11.6, y + 2, 1, 1, 1, 29, C.laranja);
    cheias.forEach((nivel, k) => {
      const z = 2 + k * 9.5;
      s += bloco(x + 2, y + 2, z, 36, 11, 1, C.metal);
      [...nivel].forEach((c, i) => { if (c === "1") s += caixa(x + 3.2 + i * 5.8, y + 4, z + 1, 4.8, 8, 4 + ((i + k) % 3) * 1.1); });
    });
    for (let i = 0; i < 4; i++) s += bloco(x + 2 + i * 11.6, y + 13, 1, 1, 1, 29, C.laranja);
    s += bloco(x + 1, y + 19, 1, 40, 1.4, 0.6, C.metal) + bloco(x + 20, y + 18, 1.6, 6, 4, 2, C.escuro)
      + bloco(x + 22, y + 19, 3.6, 1.6, 1.6, 27, C.maquina) + bloco(x + 20, y + 19, 13, 8, 6, 1, C.metal) + caixa(x + 21, y + 19.6, 14, 6, 5, 4.6);
    return s;
  },
  // Mesa de corte com a chapa, o plano de corte e o pórtico
  marcenaria(x, y) {
    let s = bloco(x, y, 0, 42, 30, 1, C.base) + bloco(x + 4, y + 4, 1, 34, 20, 7, C.maquina) + esq(x + 6, y + 24, 2.5, 9, 4, "#1d1f20")
      + bloco(x + 5, y + 5, 8, 32, 18, 1, C.madeira);
    const z = 9, r = (a, b, w, h) => linha([[x + a, y + b, z], [x + a + w, y + b, z], [x + a + w, y + b + h, z], [x + a, y + b + h, z], [x + a, y + b, z]], "#3d4042", 3.5);
    s += r(7, 7, 9, 14) + r(17.5, 7, 7, 6) + r(17.5, 15, 7, 6) + r(29, 7, 6, 14);
    s += bloco(x + 24, y + 2.4, 1, 3.4, 1.6, 19, C.laranja) + bloco(x + 24, y + 4, 16, 3.4, 20, 4, C.laranja) + bloco(x + 24, y + 24, 1, 3.4, 1.6, 19, C.laranja)
      + bloco(x + 27.4, y + 12, 11, 3, 4, 9, C.metal) + bloco(x + 28.4, y + 13.4, 9, 1, 1, 2, C.escuro);
    for (let i = 0; i < 4; i++) s += bloco(x + 4, y + 26, 1 + i * 1.1, 16, 3.4, 0.9, C.madeira);
    return s;
  },
  // Balança com coluna e visor, e o arquivo de prontuários
  nutricionistas(x, y) {
    let s = bloco(x, y, 0, 34, 28, 1, C.base) + bloco(x + 3, y + 3, 1, 11, 9, 20, C.metal);
    for (let i = 0; i < 4; i++) s += esq(x + 4, y + 12, 2 + i * 4.8, 9, 3.9, "#9a9ea1") + esq(x + 7.4, y + 12, 3.8 + i * 4.8, 2.2, 0.7, "#1d1f20");
    s += bloco(x + 21, y + 5, 1, 2.4, 2.4, 21, C.maquina) + bloco(x + 18, y + 8, 1, 11, 11, 2.4, C.escuro) + topo(x + 19, y + 9, 3.4, 9, 9, "#f2f3f3")
      + bloco(x + 18, y + 5.6, 21, 9, 3, 6, C.escuro) + esq(x + 19, y + 8.6, 22.3, 7, 3.4, "#ff6a1f");
    return s;
  },
  // Gabinete de automação com a torre de sinal
  assistente(x, y) {
    let s = bloco(x, y, 0, 30, 28, 1, C.base) + bloco(x + 6, y + 5, 1, 16, 13, 23, C.maquina);
    s += esq(x + 7.5, y + 18, 3, 6, 19, "#1d1f20") + esq(x + 14.5, y + 18, 3, 6, 19, "#1d1f20");
    for (let i = 0; i < 5; i++) s += esq(x + 8.6, y + 18, 5 + i * 3.4, 3.8, 1.2, i % 2 ? "#ff6a1f" : "#f2f3f3") + esq(x + 15.6, y + 18, 5 + i * 3.4, 3.8, 1.2, i === 2 ? "#ff6a1f" : "#c3c6c8");
    s += bloco(x + 12.5, y + 10, 24, 1.6, 1.6, 4, C.metal) + bloco(x + 11.6, y + 9, 28, 3.6, 3.6, 3, ["#f2f3f3", "#c3c6c8", "#9a9ea1"])
      + bloco(x + 11.6, y + 9, 31.3, 3.6, 3.6, 3, ["#ffc9a8", "#ffa56f", "#d97c45"]) + bloco(x + 11.6, y + 9, 34.6, 3.6, 3.6, 3, C.laranja);
    return s;
  },
};

const svg = (caixaVista, conteudo, classe = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caixaVista}"${classe}>${conteudo}</svg>`;

// Palete vazio, para a página não encontrada
const vazia = () => {
  let s = bloco(0, 0, 0, 34, 30, 1, C.base);
  for (const y of [5, 13, 21]) s += bloco(5, y, 1, 24, 3, 1.6, C.madeira);
  for (let i = 0; i < 6; i++) s += bloco(5 + i * 4.2, 5, 2.6, 3, 19, 0.9, C.madeira);
  return svg("-280 -60 600 420", s);
};
exports.vazia = vazia;

// Vista de uma estação sozinha, para o card e a página do sistema
exports.desenhos = Object.keys(estacao);
exports.estacao = (nome) => svg("-275 -355 660 740", estacao[nome](0, 0));

// A planta inteira: as quatro estações ligadas por esteiras
exports.planta = () => {
  const L = 106, A = 82;
  let s = bloco(0, 0, -5, L, A, 5, C.piso);
  for (let i = 1; i < L / 10; i++) s += linha([[i * 10, 0, 0], [i * 10, A, 0]], "#999da0", 1);
  for (let i = 1; i < A / 10; i++) s += linha([[0, i * 10, 0], [L, i * 10, 0]], "#999da0", 1);
  // Corredor central: esteira de entrada até o meio e saída pela frente
  const faixa = (x, y, dx, dy) => bloco(x, y, 0, dx, dy, 1.6, ["#d5d7d8", "#1d1f20", "#121314"]);
  s += faixa(0, 38, 56, 6);
  for (let i = 1; i < 19; i++) s += linha([[i * 2.8, 38, 1.6], [i * 2.8, 44, 1.6]], "#8b8f92", 2.5);
  s += faixa(50, 44, 6, 38);
  for (let i = 1; i < 14; i++) s += linha([[50, 43 + i * 2.8, 1.6], [56, 43 + i * 2.8, 1.6]], "#8b8f92", 2.5);
  const rota = "M" + [[2, 41, 0], [53, 41, 0], [53, 79, 0]].map((p) => P(...p)).join("L");
  s += estacao.logistica(4, 4) + estacao.marcenaria(62, 4);
  s += [1, 2, 3].map((k) => `<g class="plant__pack plant__pack--${k}">${caixa(-2.3, -2.3, 1.6, 4.6, 4.6, 4)}</g>`).join("");
  s += estacao.nutricionistas(8, 50) + estacao.assistente(68, 48);
  return { svg: svg("-725 -285 1660 1290", s, ' class="plant__svg" aria-hidden="true"'), rota };
};
