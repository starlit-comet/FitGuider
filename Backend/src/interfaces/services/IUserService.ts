import { LoginUserDTO } from "@/DTOs/user/loginUser.dto";
import { CreateUserDTO } from "../../DTOs/user/createUser.dto";
import { IUser } from "../../models/user.model";

export interface IUserService{
    registerUser(dto:CreateUserDTO):Promise<{user:Partial<IUser>}>;
    login(dto:LoginUserDTO) : Promise<{user:Partial<IUser>;token:string}>
    getUsers():Promise<{users:Partial<IUser>[]}>
}