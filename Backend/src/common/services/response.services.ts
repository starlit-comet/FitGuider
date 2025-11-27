import { Response } from "express";
import { ApiResponse } from "../types/ApiResponse";
import { HTTP_STATUS } from "../constants/httpStatus";

class ResponseService{
    success<T>(
        res:Response,
        data :T,
        message:string = 'OK',
        statusCode:number = HTTP_STATUS.OK,
    ){
        const body : ApiResponse<T> = {success:true,message,data};
        return res.status(statusCode).json(body)
    }

    fail(
        res:Response, 
        message:string = 'Error',
        statusCode:number=HTTP_STATUS.BAD_REQUEST,
        errors?:any,
    ){
        const body : ApiResponse = {success:false,message,errors};
        return res.status(statusCode).json(body);
    }
}

export const responseService = new ResponseService()