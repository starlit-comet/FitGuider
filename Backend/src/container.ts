import { UserRepository } from "./repositories/user.repository";
import { UserService } from "./services/user.service";
import { AuthController } from "./controllers/auth.controller";


const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const authController = new AuthController(userService);

export default {
    userRepository,
    userService,
    resolveAuthController : () => authController
}