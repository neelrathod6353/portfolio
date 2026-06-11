FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install --production

COPY . .

RUN npm prune --production

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "server.js"]
