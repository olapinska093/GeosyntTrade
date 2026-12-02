# Etap 1: budowa frontendu (Vite) do katalogu dist
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Etap 2: serwer Node (Express): strona + API + panel /geosynt-admin
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    DATA_DIR=/app/data \
    DIST_DIR=/app/dist
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server ./server
COPY src/data ./src/data
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/data && chown -R node:node /app/data
USER node
VOLUME ["/app/data"]
EXPOSE 3000
CMD ["node", "server/index.js"]
