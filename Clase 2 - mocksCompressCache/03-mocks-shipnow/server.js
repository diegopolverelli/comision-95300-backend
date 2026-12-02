import express from 'express'
import mongoose from 'mongoose'
import usersRouter from './routes/users.js'
import productsRouter from './routes/products.js'
import ordersRouter from './routes/orders.js'
import deliveriesRouter from './routes/deliveries.js'

const app = express()

const PORT = 8080
const JWT_SECRET = 'mi_clave_secreta'

mongoose.connect('mongodb://127.0.0.1:27017/shipnow')
console.log('Conectando a MongoDB...')

app.use(express.json())

app.use('/api/users', usersRouter)
app.use('/api/products', productsRouter)
app.use('/api/orders', ordersRouter)
app.use('/api/deliveries', deliveriesRouter)

app.listen(PORT, () => {
    console.log('Servidor corriendo en puerto ' + PORT)
    console.log('JWT_SECRET: ' + JWT_SECRET)
})
