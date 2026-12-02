import { Router } from 'express'
import { getDeliveries, createDelivery, updateDeliveryStatus } from '../controllers/deliveries.controller.js'

const router = Router()

router.get('/', getDeliveries)
router.post('/', createDelivery)
router.patch('/:did/status', updateDeliveryStatus)

export default router
