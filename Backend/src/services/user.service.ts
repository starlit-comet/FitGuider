import { IUserService } from "../interfaces/services/IUserService";
import { CreateUserDTO } from "../DTOs/user/createUser.dto";
import { IUserRepository } from "../interfaces/repositories/user/IUserRepository";
import { HttpError } from "../utils/httpError";

import bcrypt from 'bcryptjs'
import { IUser } from "../models/user.model";
import { LoginUserDTO } from "@/DTOs/user/loginUser.dto";
import JwtUtils from '../utils/jwt'

export class UserService implements IUserService {
    private userRepo: IUserRepository;
    private saltRounds = 10;

    constructor(userRepo: IUserRepository) {
        this.userRepo = userRepo
    }

    async registerUser(dto: CreateUserDTO): Promise<{ user: Partial<IUser>; }> {
        const existing = await this.userRepo.findByEmail(dto.email)
        if (existing) {
            throw new HttpError(409, 'Email Already exists')
        }
        const hashed = await bcrypt.hash(dto.password, this.saltRounds)
        const created = await this.userRepo.create({
            name: dto.name,
            email: dto.email,
            password: hashed
        })
        const safeUser = {
            id: created._id,
            name: created.name,
            email: created.email,
            password: created.password,
            createdAt: created.createdAt,
        }
        return { user: safeUser }
    }
    async login(dto: LoginUserDTO): Promise<{ user: Partial<IUser>;token:string }> {
        const existing = await this.userRepo.findByEmail(dto.email)
        if(!existing) throw new HttpError(401,'Email not found')
        const passwordMatch = await bcrypt.compare(dto.password,existing.password)
        if(!passwordMatch) throw new HttpError(401,'Invalid Password')
        const loggedUser = {
        id:existing._id,
        name:existing.name,
        email:existing.email,
        createdAt:existing.createdAt
        }
        const token = JwtUtils.generateToken({
            userId:loggedUser.id.toString(),
            email:loggedUser.email,
            name:loggedUser.name
        })
        return {user:loggedUser,token}
    }
    async  getUsers(): Promise<{ users: Partial<IUser>[]; }> {
        const result = await this.userRepo.getUsers()
        return {users:result}
    }
}