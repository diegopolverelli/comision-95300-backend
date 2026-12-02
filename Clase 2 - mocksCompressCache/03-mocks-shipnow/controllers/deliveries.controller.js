import Delivery from '../models/Delivery.js'
import Order from '../models/Order.js'
import User from '../models/User.js'

export const getDeliveries = async (req, res) => {
    const deliveries = await Delivery.find()
    const result = []
    for (const delivery of deliveries) {
        const order = await Order.findById(delivery.order)
        const driver = await User.findById(delivery.driver)
        result.push({ ...delivery.toObject(), order, driver })
    }
    res.json(result)
}

export const createDelivery = async (req, res) => {
    try {
        const { order, driver, priority } = req.body
        if (!order) return res.status(400).send('Falta el pedido')

        const foundOrder = await Order.findById(order)
        if (!foundOrder) return res.status(404).json({ error: 'Pedido no encontrado' })

        const foundDriver = await User.findById(driver)
        if (!foundDriver) return res.status(404).json({ message: 'Repartidor no encontrado' })

        const delivery = await Delivery.create({
            order,
            driver,
            status: 'assigned',
            priority: priority || 'normal'
        })

        foundOrder.status = 'assigned'
        await foundOrder.save()

        res.status(201).json(delivery)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
}

export const updateDeliveryStatus = async (req, res) => {
    try {
        const delivery = await Delivery.findByIdAndUpdate(
            req.params.did,
            { status: req.body.status },
            { new: true }
        )
        if (!delivery) return res.status(404).json({ status: 'fail', msg: 'Entrega no existe' })

        if (req.body.status === 'delivered') {
            const order = await Order.findById(delivery.order)
            order.status = 'delivered'
            await order.save()
        }

        res.json(delivery)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
}
