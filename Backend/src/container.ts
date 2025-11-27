import { UserRepository } from "./repositories/user.repository";
import { UserService } from "./services/user.service";
import { AuthController } from "./controllers/User/auth.controller";
import { TrainerRepository } from "./repositories/trainer.repository";
import { TrainerService } from "./services/trainer.service";
import { TrainerController } from "./controllers/Trainer/trainer.controller";


const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const authController = new AuthController(userService);



const trainerRepository = new TrainerRepository()
const trainerService = new TrainerService(trainerRepository)
const trainerController = new TrainerController(trainerService)


export default {
    userRepository,
    userService,
    resolveAuthController : () => authController,
    trainerRepository,
    trainerService,
    resolveTrainerController : () => trainerController
}