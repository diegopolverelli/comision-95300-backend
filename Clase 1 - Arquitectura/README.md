# ShipNow API

API de logística para gestionar usuarios y productos. Base del proyecto de **Programación Backend III: Testing y Escalabilidad**.

## Requisitos

- Node.js 20+
- MongoDB en `mongodb://127.0.0.1:27017`

## Instalación

```bash
npm install
cp .env.example .env   # en Windows: copy .env.example .env
npm run dev
```

La API queda en `http://localhost:8080`.

> En el arranque de la semana los valores pueden estar todavía hardcodeados en `src/server.js`. Tras la refactorización de entorno se leen desde `.env`.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto HTTP (default 8080) |
| `MONGODB_URI` | URI de MongoDB |
| `NODE_ENV` | `development` / `test` / `production` |
| `JWT_SECRET` | Secreto para tokens (no hardcodear) |

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/users` | Listar usuarios |
| GET | `/api/users/:id` | Detalle de usuario |
| POST | `/api/users` | Crear usuario |
| PUT | `/api/users/:id` | Editar usuario |
| DELETE | `/api/users/:id` | Eliminar usuario |
| GET | `/api/products` | Listar productos |
| GET | `/api/products/:id` | Detalle de producto |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Editar producto |
| DELETE | `/api/products/:id` | Eliminar producto |

## Estructura (objetivo de esta entrega)

```
src/
  config/        # entorno validado al arranque
  constants/     # roles y estados con Object.freeze
  controllers/   # HTTP → service
  services/      # reglas de negocio
  repositories/  # único lugar que habla con Mongoose
  models/
  routes/        # solo cablean path → controller
```

**Decisión técnica:** el status del producto (`available` / `out_of_stock`) se calcula en el **service**, no en el repository ni en la ruta. El repository solo persiste; el controller solo traduce HTTP.

## Postman

1. Importá `postman/ShipNow-Clase-1.postman_collection.json`
2. Importá `postman/ShipNow-Clase-1.postman_environment.json`
3. Seleccioná el environment **ShipNow Clase-1 Local**
4. Corré la carpeta **00 - Flujo completo**

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Desarrollo con watch |
| `npm start` | Producción |
