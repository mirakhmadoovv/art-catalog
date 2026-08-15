FROM node:22-slim

WORKDIR /opt/app

# Копируем только файлы про зависимости, чтобы Docker мог закешировать npm install
COPY package.json package-lock.json ./
RUN npm install

# Теперь копируем весь остальной код
COPY . .

# npm run build здесь намеренно нет: в docker-compose папка ./backend
# проброшена в /opt/app как bind mount, поэтому dist/ из образа всё равно
# перекрывается хостовым, а `npm run develop` собирает админку сам при старте.
# Образ рассчитан на разработку; для продакшен-деплоя понадобится отдельная
# стадия с `npm run build` и CMD ["npm", "start"].

EXPOSE 1337

CMD ["npm", "run", "develop"]
