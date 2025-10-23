import express from 'express'
import tripDestinationsController from '../controllers/trip_destinations.js'

const router = express.Router()

router.post('/', tripDestinationsController.insertTripDestination)
router.get('/', tripDestinationsController.getTripDestinations)
router.get('/:id', tripDestinationsController.getTripDestination)
router.patch('/:id', tripDestinationsController.updateTripDestination)
router.delete('/:id', tripDestinationsController.deleteTripDestination)

export default router