import { ITrainerRepository } from "@/interfaces/repositories/trainer/ITrainerRepository";
import { CreateTrainerDTO } from "@/DTOs/trainer/createTrainer.dto";
import { TrainerModel,ITrainer } from "../models/trainer.model";

export class TrainerRepository implements ITrainerRepository {
    async create (data:CreateTrainerDTO):Promise<ITrainer>{
        const trainer = new TrainerModel(data)
        return trainer.save()
    }
    async findByEmail(email: string): Promise<ITrainer | null> {
        return TrainerModel.findOne({email}).exec();
    }
}