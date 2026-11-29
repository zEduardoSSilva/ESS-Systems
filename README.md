# ESS Systems

Portal de apresentação dos sistemas sob medida que desenvolvo para empresas.

Site estático (HTML, CSS e JavaScript puro), sem build, pronto para o GitHub Pages.

## Publicar no GitHub Pages

1. No GitHub, abra **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Salve. O site fica em `https://zeduardossilva.github.io/ESS-Systems/`.

## Adicionar ou remover sistemas pelo site

1. Abra o site com `#admin` no final do endereço: `https://zeduardossilva.github.io/ESS-Systems/#admin`.
2. Na primeira vez, clique em **Configurar acesso ao GitHub** e cole um token *fine-grained*
   (GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens),
   com acesso só ao repositório `ESS-Systems` e permissão **Contents: Read and write**.
   O token fica salvo apenas no seu navegador.
3. Clique em **Adicionar sistema**, preencha e salve. O site grava o `sistemas.js` no GitHub
   e a versão nova aparece para todos em 1 a 2 minutos. Cada card também ganha um botão **Remover**.

Sem token, o botão salvar baixa o `sistemas.js` atualizado para você subir no repositório.
Também dá para editar o `sistemas.js` à mão.

## Editar o resto do conteúdo

Em `index.html`, os trechos a trocar estão marcados com `⚠ PREENCHER`:

- **Sobre**: texto e foto (troque o bloco `about__photo` por um `<img>`).
- **Contato**: e-mail, WhatsApp e LinkedIn.
- **Prints**: salve imagens em `assets/prints/` e informe o caminho no campo "Print" do sistema.

## Ver localmente

Abra `index.html` no navegador, ou rode `python3 -m http.server` e acesse `http://localhost:8000`.
