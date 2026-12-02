import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [{
        name: String,
        quantity: Number,
        price: Number
    }],
    deliveryAddress: { type: String, required: true },
    total: Number,
    status: { type: String, default: 'created' },
    priority: { type: String, default: 'normal' }
})

export default mongoose.model('Order', orderSchema)
