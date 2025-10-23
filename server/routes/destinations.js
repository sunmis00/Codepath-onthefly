import express from 'express'
import destinationsController from '../controllers/destinations.js'

const router = express.Router()

router.post('/', destinationsController.insertDestination)
router.get('/', destinationsController.getDestinations)
router.get('/:id', destinationsController.getDestination)
router.patch('/:id', destinationsController.updateDestination)
router.delete('/:id', destinationsController.deleteDestination)

export default router