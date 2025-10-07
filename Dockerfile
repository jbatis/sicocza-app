# Etapa 1: Build Angular con ambiente dinámico
FROM node:20-alpine AS build

WORKDIR /app
COPY . .

# ENV será la variable para definir el ambiente (default: development)
ARG ENV=development
ENV NODE_ENV=$ENV

RUN npm install
RUN npm run build -- --configuration=$ENV

# Etapa 2: Servir con NGINX
FROM nginx:stable-alpine

COPY --from=build /app/dist/sicocza-app/browser/ /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
