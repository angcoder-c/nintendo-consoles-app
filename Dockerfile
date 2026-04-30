FROM node:20-alpine

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Copiar .env si existe (para desarrollo)
COPY .env* ./

# Instalar npm globalmente para asegurar disponibilidad
RUN npm install -g npm@latest

# Copiar el código
COPY . .

# Exponer puerto
EXPOSE 5173

# El comando se pasará desde docker-compose
CMD ["sh", "-c", "npm install && npm run dev -- --host"]