import express from 'express'
import activitiesController from '../controllers/activities.js'

const router = express.Router()

router.post('/', activitiesController.createActivity)
router.get('/', activitiesController.getActivities)
router.get('/:id', activitiesController.getActivity)
router.patch('/:id', activitiesController.updateActivity)
router.delete('/:id', activitiesController.deleteActivity)

export default router