# ShipNow API

API de logística para gestionar usuarios, productos, pedidos y entregas. Base del proyecto de **Programación Backend III: Testing y Escalabilidad**.

## Requisitos

- Node.js 20+
- MongoDB corriendo en `mongodb://127.0.0.1:27017`

## Cómo correrlo

```bash
npm install
npm start        # o: npm run dev
```

La API queda en `http://localhost:8080`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/users` | Listar usuarios |
| GET | `/api/users/:id` | Detalle de usuario |
| POST | `/api/users` | Crear usuario |
| PUT | `/api/users/:id` | Editar usuario |
| DELETE | `/api/users/:id` | Eliminar usuario |
| POST | `/api/users/documents` | Subir un documento (campo `document`) |
| GET | `/api/products` | Listar productos |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Editar producto |
| GET | `/api/orders` | Listar pedidos |
| GET | `/api/orders/report` | Reporte de ventas |
| GET | `/api/orders/:oid` | Detalle de pedido |
| POST | `/api/orders` | Crear pedido |
| PATCH | `/api/orders/:oid/status` | Cambiar estado del pedido |
| GET | `/api/deliveries` | Listar entregas |
| POST | `/api/deliveries` | Crear entrega (pedido + repartidor) |
| PATCH | `/api/deliveries/:did/status` | Cambiar estado de la entrega |
| GET | `/api/mocks/mockingusers` | Usuarios de prueba (no se guardan) |
| GET | `/api/mocks/mockingorders` | Pedidos de prueba (no se guardan) |
| POST | `/api/mocks/generateData` | Genera y guarda datos de prueba |

Ejemplo de pedido:

```json
{
  "customer": "<id de un usuario>",
  "deliveryAddress": "Av. Siempre Viva 742",
  "weight": 2,
  "items": [{ "name": "Caja mediana", "quantity": 2, "price": 1500 }]
}
```
