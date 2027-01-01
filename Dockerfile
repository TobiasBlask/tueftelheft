# Baut die Web-App in der Fassung mit Familienkonto und liefert sie mit dem Server aus. Bauen vom Projektordner aus.
FROM node:22-slim
WORKDIR /heft
COPY server/package.json server/package-lock.json server/
RUN cd server && npm ci --omit=dev --no-audit --no-fund
COPY index.html styles.css ./
COPY js js
COPY werkzeug/webapp.js werkzeug/webapp.js
COPY werkzeug/web werkzeug/web
COPY ton ton
RUN node werkzeug/webapp.js --konto && rm -rf ton
COPY server/*.js server/
COPY server/seiten server/seiten
USER node
CMD ["node", "server/start.js"]
