import { IUserRepository } from "../interfaces/repositories/IUserRepository";
import { CreateUserDTO } from "../DTOs/createUser.dto";
import { UserModel, IUser } from "../models/user.model";

export class UserRepository implements IUserRepository {
    async create(data: CreateUserDTO ): Promise<IUser> {
        const user = new UserModel(data)
        return user.save()
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return UserModel.findOne({ email }).exec();
    }

}