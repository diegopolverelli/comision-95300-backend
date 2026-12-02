import mongoose from 'mongoose'

const deliverySchema = new mongoose.Schema({
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: String,
    priority: String
})

export default mongoose.model('Delivery', deliverySchema)
