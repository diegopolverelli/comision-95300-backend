import ProductService from '../services/product.service.js'

const productService = new ProductService()

class ProductController {

    async findAll(req, res) {
        try{
            const products = await productService.findAll()
            res.json(products)
        }catch(error){
            res.status(500).send('Error del servidor')
        }
    }

    async findById(req, res) {
        try {
            const product = await productService.findById(req.params.id)
            if (!product) return res.status(404).json({ error: 'Producto no encontrado' })
            res.json(product)
        } catch (error) {
            res.status(500).send('Error del servidor')
        }
    }


    async create(req, res) {
        try {
            const { name, price, stock } = req.body
            if (!name) return res.status(400).send('Falta el nombre')

            // lógica de negocio mezclada con HTTP y Mongo
            const product = await productService.create({
                name,
                price,
                stock,
                status: stock > 0 ? 'available' : 'out_of_stock'
            })
            res.status(201).json(product)
        } catch (error) {
            res.status(500).send('Error del servidor')
        }
    }

    async update(req, res) {
        try {
            const product = await productService.update(req.params.id, req.body)
            if (!product) return res.status(404).json({ error: 'Producto no encontrado' })
            res.json(product)
        } catch (error) {
            res.status(500).send('Error del servidor')
        }
    }

    async delete(req, res) {
        try {
            const product = await productService.delete(req.params.id)
            if (!product) return res.status(404).json({ message: 'Producto inexistente' })
            res.json({ message: 'Producto eliminado' })
        } catch (error) {
            res.status(500).send('Error')
        }
    }
}

export default ProductController