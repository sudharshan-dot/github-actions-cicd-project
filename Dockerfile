# Stage 1: Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /frontend

COPY frontend/package*.json ./

RUN npm ci

COPY frontend/ ./

RUN npm run build

# Stage 2: Build backend application
FROM node:22-alpine

WORKDIR /app

ARG APP_VERSION=local
ENV APP_VERSION=${APP_VERSION}

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src

COPY --from=frontend-build /frontend/dist ./public

EXPOSE 3000

CMD ["npm", "start"]
