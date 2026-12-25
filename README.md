# ESS Systems

Portal de apresentação dos sistemas sob medida que desenvolvo para empresas.

Site estático (HTML, CSS e JavaScript puro), publicado num container nginx na VPS.

## Publicar

O `Dockerfile` monta o site em dois passos: o `gerar-pagina.js` escreve os sistemas do
`sistemas.js` dentro do `index.html` (para o Google ler a lista sem JavaScript), e o nginx
serve os arquivos com compressão, proteções do navegador e a página `404.html`.

Se o `sistemas.js` tiver um erro, a montagem para e o site que está no ar continua como estava.

## Adicionar ou remover sistemas pelo site

1. Abra o site com `#admin` no final do endereço: `https://systems-ess.duckdns.org/#admin`.
2. Na primeira vez, clique em **Configurar acesso ao GitHub** e cole um token *fine-grained*
   (GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens),
   com acesso só ao repositório `ESS-Systems` e permissão **Contents: Read and write**.
   O token fica salvo apenas no seu navegador.
3. Clique em **Adicionar sistema**, preencha e salve. O site grava o `sistemas.js` no GitHub
   e a versão nova aparece para todos em 1 a 2 minutos. Cada card também ganha um botão **Remover**.

Sem token, o botão salvar baixa o `sistemas.js` atualizado para você subir no repositório.
Também dá para editar o `sistemas.js` à mão. O desenho do card fica no `cartao.js`.

## Editar o resto do conteúdo

Em `index.html`, os trechos a trocar estão marcados com `⚠ PREENCHER`:

- **Sobre**: texto e foto (troque o bloco `about__photo` por um `<img>`).
- **Contato**: e-mail, WhatsApp e LinkedIn.
- **Prints**: salve imagens em `assets/prints/` e informe o caminho no campo "Print" do sistema.

## Ver localmente

Abra `index.html` no navegador, ou rode `python3 -m http.server` e acesse `http://localhost:8000`.
Para ver igual ao publicado, com a página de erro e as proteções, use
`docker build -t ess . && docker run --rm -p 8080:80 ess` e acesse `http://localhost:8080`.
