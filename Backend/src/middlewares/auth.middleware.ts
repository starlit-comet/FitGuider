import {Request,Response,NextFunction} from 'express'
import jwtUtil from '../utils/jwt'

import { HttpError } from '@/utils/httpError'

export interface AuthRequest extends Request{
    user ? : {userId:string,email:string};
}

export const requrieAuth = (req:AuthRequest,res:Response,next:NextFunction)=>{
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return next(new HttpError(401,"Authorization token missing"))
    }
    const token = authHeader.split(' ')[1]
    try {
        const payload = jwtUtil.verifyToken(token);
        req.user = {userId:payload.userId,email:payload.email}
        next()
    } catch (error) {
        return next(new HttpError(401,"Invalid token"))
    }
}