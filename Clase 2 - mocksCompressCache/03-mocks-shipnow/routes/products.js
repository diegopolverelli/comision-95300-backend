import { Router } from 'express'
import Product from '../models/Product.js'

const router = Router()

router.get('/', async (req, res) => {
    const products = await Product.find()
    res.json(products)
})

router.post('/', async (req, res) => {
    try {
        const { name, price, stock } = req.body
        if (!name) return res.status(400).send('Falta el nombre')

        const product = await Product.create({
            name,
            price,
            stock,
            status: stock > 0 ? 'available' : 'out_of_stock'
        })
        res.status(201).json(product)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body)
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' })
        res.json(product)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

export default router
