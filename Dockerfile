# Monta as páginas a partir do sistemas.js e do site.js (ver gerar-pagina.js).
FROM node:22-alpine AS pagina
WORKDIR /site
COPY index.html sistema.html site.js sistemas.js cartao.js gerar-pagina.js planta.js ./
RUN node gerar-pagina.js /saida

# Site estático servido pelo nginx (container do portfólio na VPS).
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY 404.html styles.css script.js orcamento.js site.js sistemas.js cartao.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY --from=pagina /saida /usr/share/nginx/html
EXPOSE 80
