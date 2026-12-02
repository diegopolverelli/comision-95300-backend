import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    stock: Number,
    status: String
})

export default mongoose.model('Product', productSchema)
