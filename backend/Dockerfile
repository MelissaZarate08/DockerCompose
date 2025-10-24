FROM node:18-slim

# instalar curl para healthcheck y utilidades básicas
RUN apt-get update && apt-get install -y --no-install-recommends curl \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

COPY package.json ./

RUN npm install --only=production

COPY . .

EXPOSE 5000

CMD ["node", "src/app.js"]
