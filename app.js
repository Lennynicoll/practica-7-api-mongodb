// Cargar las variables de entorno del archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Responde según el tipo de error que lanzó Mongoose
function manejarError(error, res) {
    // El id no tiene un formato válido de MongoDB
    if (error.name === 'CastError' && error.path === '_id') {
        return res.status(400).json({ mensaje: 'Id no valido' })
    }
    // Falló alguna validación del schema (campo faltante, precio negativo, etc.)
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({ mensaje: 'Datos no validos: ' + error.message })
    }
    // Cualquier otro error inesperado
    console.error(error)
    res.status(500).json({ mensaje: 'Error interno del servidor' })
}

// Revisa que el cuerpo de la petición traiga los tres campos obligatorios
function faltanCampos({ nombre, descripcion, precio }) {
    return !nombre || !descripcion || precio === undefined || precio === null || precio === ''
}

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        manejarError(error, res)
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST - Crear un nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos obligatorios
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        // MongoDB genera el _id automáticamente
        const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        manejarError(error, res)
    }
})

// PUT - Actualizar un producto existente
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos obligatorios
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        // new: true devuelve el producto ya actualizado; runValidators aplica las reglas del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        manejarError(error, res)
    }
})

// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        manejarError(error, res)
    }
})

// Conectar a MongoDB y, si la conexión es exitosa, levantar el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar a MongoDB:', error.message)
    })
