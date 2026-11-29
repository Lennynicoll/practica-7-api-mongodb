# Práctica 7 - API de productos con MongoDB

API REST de productos hecha con Node.js, Express y Mongoose. Los datos se guardan en MongoDB, por lo que se conservan aunque el servidor se reinicie.

## Requisitos

- Node.js
- Una base de datos MongoDB (MongoDB Atlas o MongoDB Community) con una base de datos llamada `tienda`

## Cómo ejecutar

1. Instalar las dependencias:

```bash
npm install
```

2. Crear un archivo `.env` en la raíz del proyecto (puedes copiar `.env.example`) con tu cadena de conexión:

```
MONGODB_URI=mongodb+srv://usuario:clave@cluster0.xxxxx.mongodb.net/tienda
PORT=3000
```

3. Iniciar el servidor:

```bash
npm run dev
```

El servidor corre en http://localhost:3000 y en la terminal debe aparecer "Conectado a MongoDB".

> El archivo `.env` contiene la contraseña de la base de datos, por eso no se sube a GitHub.

## Endpoints

| Método | Ruta              | Acción                       | Códigos            |
|--------|-------------------|------------------------------|--------------------|
| GET    | /productos        | Listar todos los productos   | 200                |
| GET    | /productos/:id    | Obtener un producto por _id  | 200, 400, 404      |
| POST   | /productos        | Crear un producto            | 201, 400           |
| PUT    | /productos/:id    | Actualizar un producto       | 200, 400, 404      |
| DELETE | /productos/:id    | Eliminar un producto         | 200, 400, 404      |

## Modelo

```js
{
  nombre: String,       // obligatorio
  descripcion: String,  // obligatorio
  precio: Number        // obligatorio, no negativo
}
```

## Ejemplo: crear un producto

```json
{
  "nombre": "Audifonos Bluetooth",
  "descripcion": "Audifonos inalambricos con microfono",
  "precio": 2200
}
```
