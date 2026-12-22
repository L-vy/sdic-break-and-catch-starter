FROM node:16

ENV NODE_ENV=production
WORKDIR /app

COPY --chown=node:node package*.json ./
RUN npm ci --omit=dev

COPY --chown=node:node src ./src

USER root

EXPOSE 3000
CMD ["node", "src/server.js"]
