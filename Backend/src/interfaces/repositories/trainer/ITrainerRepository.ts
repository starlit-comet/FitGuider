import { CreateTrainerDTO } from "@/DTOs/trainer/createTrainer.dto";
import { ITrainer } from "@/models/trainer.model";

export interface ITrainerRepository{
    create(data:CreateTrainerDTO):Promise<ITrainer>;
    findByEmail(email:string):Promise<ITrainer|null>
}