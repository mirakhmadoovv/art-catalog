FROM node:22-slim

WORKDIR /opt/app

# Копируем только файлы про зависимости, чтобы Docker мог закешировать npm install
COPY package.json package-lock.json ./
RUN npm install

# Теперь копируем весь остальной код
COPY . .

RUN npm run build

EXPOSE 1337

CMD ["npm", "run", "develop"]
