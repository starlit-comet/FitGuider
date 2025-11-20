import { CreateTrainerDTO } from "@/DTOs/trainer/createTrainer.dto";
import { ITrainer } from "@/models/trainer.model";

export interface ITrainerService{
    registerTrainer(dto:CreateTrainerDTO):Promise<{trainer:Partial<ITrainer>,token:string}>;

}