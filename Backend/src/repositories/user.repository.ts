import { IUserRepository } from "../interfaces/repositories/user/IUserRepository";
import { CreateUserDTO } from "../DTOs/user/createUser.dto";
import { UserModel, IUser } from "../models/user.model";

export class UserRepository implements IUserRepository {
    async create(data: CreateUserDTO ): Promise<IUser> {
        const user = new UserModel(data)
        return user.save()
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return UserModel.findOne({ email }).exec();
    }

    async getUsers():Promise<IUser[]>{
        const users= await UserModel.find().exec();
        return users
    }

}