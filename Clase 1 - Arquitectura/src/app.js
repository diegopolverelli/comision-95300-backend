import express from 'express'
import usersRouter from './routes/users.js'
import productsRouter from './routes/products.js'

const app = express()

app.use(express.json())

app.use('/api/users', usersRouter)
app.use('/api/products', productsRouter)

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString()})
})

export default app