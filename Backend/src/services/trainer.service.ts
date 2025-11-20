import { ITrainerRepository } from "@/interfaces/repositories/trainer/ITrainerRepository";
import { ITrainerService } from "../interfaces/services/ITrainerService";
import { CreateTrainerDTO } from "@/DTOs/trainer/createTrainer.dto";
import { HttpError } from "../utils/httpError";
import bcrypt from 'bcryptjs'
import { ITrainer } from "@/models/trainer.model";
import JwtUtils from '../utils/jwt'
export class TrainerService implements ITrainerService {
    private trainerRepo : ITrainerRepository
    private saltRounds = 10

    constructor(trainerRepo: ITrainerRepository){
        this.trainerRepo = trainerRepo
    }
    async  registerTrainer(dto:CreateTrainerDTO):Promise<{trainer:Partial<ITrainer>,token:string}>{
        const existing = await this.trainerRepo.findByEmail(dto.email)
        if(existing) throw new HttpError(409,'Email Already exists')
        const hashed = await bcrypt.hash(dto.password,this.saltRounds)
        const created = await this.trainerRepo.create({
            name:dto.name,
            email:dto.email,
            password:hashed
        })
        const safeTrainer = {
            id:created._id,
            name:created.name,
            email:created.email,
            password:created.password,
            createdAt:created.createdAt
        }
        return {trainer:safeTrainer,token:JwtUtils.generateToken({userId:created._id.toString(),email:created.email,name:created.name})}
    }
}