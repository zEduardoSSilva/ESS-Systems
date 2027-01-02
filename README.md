# Nexus Systems

Portal de apresentação dos sistemas sob medida que desenvolvo para empresas.

Site estático (HTML, CSS e JavaScript puro), publicado num container nginx na VPS.

## Publicar

O `Dockerfile` monta o site em dois passos: o `gerar-pagina.js` escreve os sistemas do
`sistemas.js` na página inicial, cria uma página para cada um em `sistemas/` e os arquivos
`sitemap.xml` e `robots.txt`, e o nginx serve os arquivos com compressão, proteções do navegador e a página `404.html`.

Se o `sistemas.js` tiver um erro, a montagem para e o site que está no ar continua como estava.

## Adicionar ou remover sistemas

Edite o `sistemas.js` neste repositório, copiando um dos sistemas como modelo, e salve na `main`.
A versão nova aparece para todos em 1 a 2 minutos. O desenho do card fica no `cartao.js`.

Campos opcionais de cada sistema, só no arquivo: `pagina` (nome do endereço), `situacao`,
`desenho` (estação da planta: `logistica`, `marcenaria`, `nutricionistas` ou `assistente`),
`depois` e `recursos` (lista com `nome` e `texto`), `convite` (a pergunta do fim da página), `diaADia` (quatro passos), `conversa` (exemplo de
mensagens, sempre com dados inventados), `telas` (lista com `imagem` e `legenda`)
e `resultado`. A parte sem conteúdo não aparece.

## Divulgar um sistema

Cada sistema tem um endereço curto (`/marcenaria`, `/logistica`, `/nutricionistas`, `/assistente-ia`)
e uma imagem própria para quando o endereço é enviado no WhatsApp ou nas redes: `assets/capas/<pagina>.png`,
1200 x 630. Sem ela, vale a `assets/capa.png`. A frase da imagem e do topo da página é o campo `chamada`.

## Endereço do site e contatos

Ficam no `site.js`: WhatsApp, e-mail, LinkedIn e GitHub. O que estiver vazio não aparece. Com um número real, aparecem o botão fixo, o pedido de orçamento e a
mensagem pronta de cada sistema. Sem número, essas partes ficam fora do site.

## Editar o resto do conteúdo

Em `index.html`, os trechos a trocar estão marcados com `⚠ PREENCHER`:

- **Sobre**: texto e foto (troque o bloco `about__photo` por um `<img>`).
- **Desenhos**: a planta e as estações saem do `planta.js`.
- **Prints**: salve imagens em `assets/prints/` e informe o caminho no campo "Print" do sistema.

## Ver localmente

Rode `node gerar-pagina.js previa && cp -r *.js *.css assets previa/` e abra `previa/index.html`.
Para ver igual ao publicado, com a página de erro e as proteções, use
`docker build -t ess . && docker run --rm -p 8080:80 ess` e acesse `http://localhost:8080`.

## Regra de testes

- **No máximo 2 testes completos por dia**, no computador. Não se testa tudo a cada envio.
- **Os testes do GitHub (Actions) não rodam sozinhos.** Se houver algum, só à mão.
- Não crie workflow que dispare a cada envio (`push` ou `pull_request`).
