import { Schema,model,Document } from "mongoose";

export interface ITrainer extends Document{
    name:string;
    email:string;
    password:string;
    createdAt:Date;
    updatedAt:Date;
}

const trainerSchema = new  Schema<ITrainer>({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
    },
    
},{
    timestamps:true
})

export const TrainerModel = model<ITrainer>("Trainer",trainerSchema)