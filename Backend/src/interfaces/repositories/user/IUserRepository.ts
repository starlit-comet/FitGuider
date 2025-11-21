import { CreateUserDTO } from "../../../DTOs/user/createUser.dto";
import { IUser } from "../../../models/user.model";

export interface IUserRepository{
    create(data:CreateUserDTO):Promise<IUser>;
    findByEmail(email:string):Promise<IUser|null>
    getUsers():Promise<IUser[]>
}