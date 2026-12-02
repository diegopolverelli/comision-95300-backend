import { Router } from 'express'
import Order from '../models/Order.js'
import User from '../models/User.js'
import { emailProvider } from '../utils/emailProvider.js'

const router = Router()

router.get('/', async (req, res) => {
    const orders = await Order.find().populate('customer')
    res.json(orders)
})

router.get('/report', async (req, res) => {
    const orders = await Order.find()
    const start = Date.now()
    while (Date.now() - start < 5000) {
        // Bloquea el Event Loop durante 5 segundos
    }
    const totalSales = orders.reduce((acc, order) => acc + order.total, 0)
    res.json({ status: 'success', totalOrders: orders.length, totalSales })
})

router.get('/:oid', async (req, res) => {
    try {
        const order = await Order.findById(req.params.oid)
        if (!order) return res.status(404).json({ status: 'fail', msg: 'Pedido no existe' })
        res.json(order)
    } catch (error) {
        res.status(500).send('Error interno')
    }
})

router.post('/', async (req, res) => {
    try {
        const { customer, items, deliveryAddress, weight } = req.body

        // 1. Validación manual de datos
        if (!customer || !deliveryAddress) return res.status(400).send('Faltan datos')

        const user = await User.findById(customer)
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' })

        // 2. Lógica de negocio mezclada
        const shippingCost = (weight || 1) * 10
        const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0) + shippingCost

        // 3. Acceso directo a la base de datos (Mongoose)
        const order = await Order.create({
            customer,
            items,
            deliveryAddress,
            total,
            status: 'created',
            priority: req.body.priority || 'normal'
        })

        // 4. Notificaciones integradas (Acoplamiento)
        await emailProvider.send(user.email, 'Orden creada: ' + order._id)
        console.log('pedido creado')

        res.status(201).json(order)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

router.patch('/:oid/status', async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.oid,
            { status: req.body.status },
            { new: true }
        )
        if (!order) return res.status(404).json({ message: 'Pedido inexistente' })
        res.json(order)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

export default router
