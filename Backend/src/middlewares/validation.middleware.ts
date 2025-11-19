import {Request,Response,NextFunction} from 'express'
import { validationResult } from 'express-validator'
import { HttpError } from '../utils/httpError'

export const handleValidation = (req:Request,res:Response,next:NextFunction) =>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        throw new HttpError(400,'Validation failed',{errors:errors.array()})
    }
    next()
}