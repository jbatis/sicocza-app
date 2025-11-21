# 🌐 SIEC Frontend - Angular 19 + Docker + NGINX

Este directorio permite contenerizar el frontend Angular 19 del proyecto SIEC usando NGINX como servidor web.

## Development server

Para instalar las dependencias del proyecto:

```bash
npm ci
```

Para ejecutar el servidor, ejecuta:

```bash
ng serve
ng serve --configuration development
ng serve --configuration qa
ng serve --configuration production
```

---

## 🏗️ Construcción por ambiente

Angular tiene múltiples entornos configurados en `src/environments/`, por ejemplo:

```
├── environments
│   ├── environment.ts
│   ├── environment.dev.ts
│   ├── environment.prod.ts
│   └── environment.qa.ts
```

Asegúrate de que tu `angular.json` tenga correctamente definidos los `fileReplacements` para cada configuración (`dev`, `qa`, `production`, etc.).

---

## 🐳 Construir imagen Docker

```bash
docker build --no-cache --progress=plain --build-arg ENV=development -t siec-frontend:dev .
```

Otro ejemplo para `qa`:

```bash
docker build --build-arg ENV=qa -t siec-frontend:qa .
```

Por defecto, si no defines `ENV`, se usará `production`.

---

## ▶️ Ejecutar contenedor

```bash
docker run -d -p 4200:80 --network siec_siec-net --name siec-frontend siec-frontend:dev
```

---

## 🧱 docker-compose.yml (opcional)

```yaml
version: '3.9'

services:
  siec-frontend:
    container_name: siec-frontend
    build:
      context: .
      dockerfile: Dockerfile
      args:
        ENV: dev
    ports:
      - "4200:80"
    networks:
      - siec-net

networks:
  siec-net:
    external: true
```

---

## 🌐 Acceder

Visita: [http://localhost:4200](http://localhost:4200)

---
# Scripts para la ejecución y compilación del proyecto.

```bash
npm run start:local
```

## Para entorno de desarrollo

```bash
npm run start:dev
npm run build:dev
```

## Para entorno de QA

```bash
npm run start:qa
npm run build:qa
```

## Para entorno de producción

```bash
npm run start:prod
npm run build:prod
```

## Para empaquetar y distribuir los proyectos.

```bash
npm run zip:prod     # Comprime el build de producción
npm run zip:qa       # Comprime el build QA
npm run zip:dev      # Comprime el build desarrollo
```
