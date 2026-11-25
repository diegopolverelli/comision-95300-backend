import mongoose from 'mongoose'
import { PRODUCT_STATUS } from '../utils/constanst.js'
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    stock: Number,
    status: {
        type: String,
        enum: Object.values(PRODUCT_STATUS),
    },
    active: Boolean,
})

export default mongoose.model('Product', productSchema)
