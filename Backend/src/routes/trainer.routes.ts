import { Router } from "express";
import container from "../container";
import { signupValidator } from "../validators/auth.validator";
import { handleValidation } from "../middlewares/validation.middleware";

const router = Router();
const trainerController = container.resolveTrainerController();

router.post("/signup", signupValidator, handleValidation, trainerController.register);

export default router;