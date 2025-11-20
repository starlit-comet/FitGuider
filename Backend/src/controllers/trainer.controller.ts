import { ITrainerService } from "../interfaces/services/ITrainerService";
import { CreateTrainerDTO } from "@/DTOs/trainer/createTrainer.dto";
import { Request,Response,NextFunction } from "express";

export class TrainerController {
    private trainerSerivce:ITrainerService;
    constructor(trainerService:ITrainerService){
        this.trainerSerivce = trainerService
    }
    register = async (req:Request,res:Response,next:NextFunction)=>{
        try {
            const dto:CreateTrainerDTO = {
                name:req.body.name,
                email:req.body.email,
                password:req.body.password
            }
            const result = await this.trainerSerivce.registerTrainer(dto)
            res.setHeader('Authorization',`Bearer ${result.token}`)
            return res.status(200).json({success:true,data:result.trainer})
        } catch (error) {
            next(error)
        }
    }
}