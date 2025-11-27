import { Router } from 'express'

import authRoutes from './auth.routes'
import trainerRoutes from './trainer.routes'

const router = Router()
router.use('/auth',authRoutes)
router.use('/trainer',trainerRoutes)
export default router