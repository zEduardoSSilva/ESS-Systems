# Escreve os sistemas dentro da página (ver gerar-pagina.js).
FROM node:22-alpine AS pagina
WORKDIR /site
COPY index.html sistemas.js cartao.js gerar-pagina.js ./
RUN node gerar-pagina.js /saida

# Site estático servido pelo nginx (container do portfólio na VPS).
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY 404.html styles.css script.js sistemas.js cartao.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY --from=pagina /saida/index.html /usr/share/nginx/html/index.html
EXPOSE 80
