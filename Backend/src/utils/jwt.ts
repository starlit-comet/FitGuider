// import  jwt from 'jsonwebtoken'
import jwt, { JwtPayload, Secret } from 'jsonwebtoken';
import config  from '../config/index'

interface JwtData{
    userId:string;
    email:string;
    name:string
}

const generateToken =  (payload:JwtData):string=>{
    return  jwt.sign(payload,config.jwtSecret! as Secret,{
        expiresIn:config.jwtExpiresIn ! as number
    })
    
}
const verifyToken = (token:string):JwtPayload =>{
    const decoded = jwt.verify(token ,config.jwtSecret);
    return decoded as JwtPayload
}

export default{
    generateToken,verifyToken
}