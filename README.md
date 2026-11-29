# ESS Systems

Portal de apresentação dos sistemas sob medida que desenvolvo para empresas.

Site estático (HTML, CSS e JavaScript puro), sem build, pronto para o GitHub Pages.

## Publicar no GitHub Pages

1. No GitHub, abra **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Salve. O site fica em `https://zeduardossilva.github.io/ESS-Systems/`.

## Editar o conteúdo

Tudo está em `index.html`, com comentários indicando o que trocar:

- **Sistemas**: cada `<article class="system">` é um sistema (nome, problema, solução, tecnologias).
- **Prints**: salve imagens em `assets/prints/` e troque o bloco `system__shot--empty` por
  `<img class="system__shot" src="assets/prints/arquivo.png" alt="Descrição">`.
- **Sobre**: texto e foto (troque o bloco `about__photo` por um `<img>`).
- **Contato**: e-mail, WhatsApp, LinkedIn e GitHub.

## Ver localmente

Abra `index.html` no navegador, ou rode `python3 -m http.server` e acesse `http://localhost:8000`.
