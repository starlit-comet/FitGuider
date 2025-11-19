import { IUserService } from "../interfaces/services/IUserService";
import { CreateUserDTO } from "../DTOs/createUser.dto";
import { IUserRepository } from "../interfaces/repositories/IUserRepository";
import { HttpError } from "../utils/httpError";

import bcrypt from 'bcryptjs'
import { IUser } from "../models/user.model";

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
}