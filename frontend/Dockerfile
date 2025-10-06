FROM node:20-alpine

WORKDIR /usr/src/app

# Копируем package.json и устанавливаем зависимости
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Копируем остальной код
COPY . .

# Открываем порт Vite (5173)
EXPOSE 5173

# Запускаем dev-сервер Vite
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]



