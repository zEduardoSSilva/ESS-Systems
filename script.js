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

/* ------------------------------------------------------------------
   Sistemas: o site publicado já traz os cards escritos no index.html.
   Aqui eles são redesenhados quando a lista muda no modo de edição.
   ------------------------------------------------------------------ */
const GITHUB = { owner: "zEduardoSSilva", repo: "ESS-Systems", branch: "main", path: "sistemas.js" };
const TOKEN_KEY = "ess-github-token";

let sistemas = Array.isArray(window.SISTEMAS) ? window.SISTEMAS.slice() : [];
const lista = document.getElementById("lista-sistemas");
const isAdmin = () => location.hash === "#admin";

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  children.forEach((c) => c && node.append(c));
  return node;
}

function renderSistemas() {
  lista.innerHTML = sistemas.map(cartaoSistema).join("\n");
  if (!isAdmin()) return;
  lista.querySelectorAll(".system__body").forEach((body, i) => {
    const rm = el("button", { type: "button", class: "system__remove", text: "Remover" });
    rm.addEventListener("click", () => removerSistema(i));
    body.append(rm);
  });
}

/* ------------------------------------------------------------------
   Modo de edição (#admin): adicionar e remover sistemas
   ------------------------------------------------------------------ */
const adminBar = document.getElementById("admin-bar");
const status = document.getElementById("admin-status");
const dialog = document.getElementById("dialog-sistema");
const form = document.getElementById("form-sistema");

function getToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; }
}
function setToken(t) {
  try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch {}
}

function arquivoSistemas() {
  return "// Lista de sistemas exibidos no portal.\n" +
    "// Pode editar à mão ou pelo próprio site (abra o site com #admin no final do endereço).\n" +
    "window.SISTEMAS = " + JSON.stringify(sistemas, null, 2) + ";\n";
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

async function publicar(mensagem) {
  const token = getToken();
  if (!token) {
    baixarArquivo();
    status.textContent = "Sem acesso ao GitHub configurado: baixei o sistemas.js atualizado. Substitua o arquivo no repositório para publicar.";
    return;
  }
  status.textContent = "Publicando…";
  const api = `https://api.github.com/repos/${GITHUB.owner}/${GITHUB.repo}/contents/${GITHUB.path}`;
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
  try {
    const atual = await fetch(`${api}?ref=${GITHUB.branch}`, { headers });
    if (!atual.ok) throw new Error(`não consegui ler o arquivo (${atual.status})`);
    const { sha } = await atual.json();
    const res = await fetch(api, {
      method: "PUT",
      headers,
      body: JSON.stringify({ message: mensagem, content: toBase64(arquivoSistemas()), sha, branch: GITHUB.branch }),
    });
    if (!res.ok) throw new Error(`o GitHub recusou a gravação (${res.status})`);
    status.textContent = "Publicado. O site atualizado aparece para todos em 1 a 2 minutos.";
  } catch (err) {
    status.textContent = `Não publiquei: ${err.message}. Confira o token em "Configurar acesso ao GitHub".`;
  }
}

function baixarArquivo() {
  const blob = new Blob([arquivoSistemas()], { type: "text/javascript" });
  const a = el("a", { href: URL.createObjectURL(blob), download: "sistemas.js" });
  document.body.append(a);
  a.click();
  a.remove();
}

function removerSistema(i) {
  const nome = sistemas[i].nome;
  sistemas.splice(i, 1);
  renderSistemas();
  publicar(`Remove o sistema ${nome} do portal`);
}

// Redesenha só ao entrar ou sair do modo de edição: trocar de seção não mexe na lista.
let modoDesenhado = lista.children.length ? false : null;
function iniciarAdmin() {
  adminBar.hidden = !isAdmin();
  if (isAdmin() === modoDesenhado) return;
  modoDesenhado = isAdmin();
  renderSistemas();
}

document.getElementById("btn-adicionar").addEventListener("click", () => {
  form.reset();
  dialog.showModal();
});
document.getElementById("btn-cancelar").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const novo = {
    nome: d.get("nome").trim(),
    titulo: d.get("titulo").trim(),
    segmento: d.get("segmento").trim(),
    problema: d.get("problema").trim(),
    solucao: d.get("solucao").trim(),
    tecnologias: d.get("tecnologias").split(",").map((t) => t.trim()).filter(Boolean),
    link: d.get("link").trim(),
    imagem: d.get("imagem").trim(),
  };
  if (sistemas.some((s) => pecas.pagina(s) === pecas.pagina(novo))) {
    dialog.close();
    status.textContent = `Já existe um sistema com o nome ${novo.nome}. Use outro nome.`;
    return;
  }
  sistemas.push(novo);
  dialog.close();
  renderSistemas();
  publicar(`Adiciona o sistema ${novo.nome} ao portal`);
});

document.getElementById("btn-token").addEventListener("click", () => {
  const atual = getToken();
  const t = prompt(
    "Cole um token do GitHub (fine-grained) com permissão Contents: Read and write só no repositório ESS-Systems.\n" +
    "Ele fica salvo apenas neste navegador. Deixe vazio para apagar.",
    atual ? "(token já salvo)" : ""
  );
  if (t === null || t === "(token já salvo)") return;
  setToken(t.trim());
  status.textContent = t.trim() ? "Token salvo neste navegador." : "Token apagado.";
});

window.addEventListener("hashchange", iniciarAdmin);
iniciarAdmin();
