import { Router } from 'express'
import ProductController from '../controllers/product.controller.js'

const productController = new ProductController()
const router = Router()

router.get('/', productController.findAll)

router.get('/:id',productController.findById)

router.post('/', productController.create)

router.put('/:id', productController.update)

router.delete('/:id', productController.delete)

export default router
