import { Request,Response,NextFunction } from "express";
import { HttpError } from "../utils/httpError";
import { responseService } from "../common/services/response.services";

export const errorHandler = (err:any,req:Request,res:Response,next:NextFunction) =>{
    if(err instanceof HttpError){
        // return res.status(err.status).json({
        //     success:false,
        //     message:err.message,
        //     details:err.details || null
        // })
        return responseService.fail(res,err.message,err.status,err.details)
    }
    console.error(err);
    return res.status(500).json({success:false,message:'Internal Server Error'})
}