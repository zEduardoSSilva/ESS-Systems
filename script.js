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

/* ------------------------------------------------------------------
   Sistemas: lidos de sistemas.js e desenhados na página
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

function safeUrl(url) {
  // Endereço vazio viraria o endereço da própria página.
  if (!url || !url.trim()) return null;
  try {
    const u = new URL(url, location.href);
    return ["http:", "https:"].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}

function renderSistemas() {
  lista.replaceChildren();
  sistemas.forEach((s, i) => {
    const link = safeUrl(s.link);
    const tags = el("ul", { class: "tags", "aria-label": "Tecnologias" },
      (s.tecnologias || []).map((t) => el("li", { text: t })));

    const body = el("div", { class: "system__body" }, [
      el("h3", { text: s.nome }),
      el("p", { class: "system__problem" }, [el("span", { text: "O problema" }), document.createTextNode(s.problema || "")]),
      el("p", { class: "system__solution" }, [el("span", { text: "A solução" }), document.createTextNode(s.solucao || "")]),
      tags,
      // Sem endereço público, o botão leva ao contato em vez de abrir um link.
      link
        ? el("a", { class: "system__link", href: link, target: "_blank", rel: "noopener", text: "Acessar o sistema" })
        : el("a", { class: "system__link", href: "#contato", "aria-label": `Pedir demonstração do ${s.nome}`, text: "Pedir demonstração" }),
    ]);

    if (isAdmin()) {
      const rm = el("button", { type: "button", class: "system__remove", text: "Remover" });
      rm.addEventListener("click", () => removerSistema(i));
      body.append(rm);
    }

    const img = s.imagem && safeUrl(s.imagem);
    const shot = img
      ? el("img", { class: "system__shot", src: img, alt: `Tela do sistema ${s.nome}`, loading: "lazy" })
      : el("div", { class: "system__shot system__shot--empty", role: "img", "aria-label": "Espaço reservado para print do sistema" },
          [el("span", { text: "Print em breve" })]);

    lista.append(el("article", { class: "system" }, [body, shot]));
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

function iniciarAdmin() {
  adminBar.hidden = !isAdmin();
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
    problema: d.get("problema").trim(),
    solucao: d.get("solucao").trim(),
    tecnologias: d.get("tecnologias").split(",").map((t) => t.trim()).filter(Boolean),
    link: d.get("link").trim(),
    imagem: d.get("imagem").trim(),
  };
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
