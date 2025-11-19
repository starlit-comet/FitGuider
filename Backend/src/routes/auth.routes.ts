import {Router} from 'express'
import { AuthController } from '../controllers/auth.controller'
import { signupValidator } from '../validators/auth.validator'
import { handleValidation } from '../middlewares/validation.middleware'
import  container from '../container'

const router = Router();
const authController = container.resolveAuthController();

router.post('/signup',signupValidator,handleValidation,authController.register);

export default router;
