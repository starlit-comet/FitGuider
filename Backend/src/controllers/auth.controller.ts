import { Request, Response, NextFunction } from "express";
import { IUserService } from "../interfaces/services/IUserService";
import { CreateUserDTO } from "../DTOs/user/createUser.dto";
import { LoginUserDTO } from "@/DTOs/user/loginUser.dto";
// import { Result } from "express-validator";

export class AuthController {
    private userService: IUserService; // starts with _ underscore

    constructor(userService: IUserService) {
        this.userService = userService;
    }


    // use mapper profile
    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto: CreateUserDTO = { // mapping in service layer
                name: req.body.name,
                email: req.body.email,
                password: req.body.password,
            };
            const result = await this.userService.registerUser(dto);
            result.user.password = "";
            return res.status(201).json({ success: true, data: result.user }); // use enum for status codes
        } catch (error) {
            next(error);
        }
    };
    login = async (req:Request,res:Response,next:NextFunction)=>{
        try {
            const dto : LoginUserDTO = {
                email : req.body.email,
                password:req.body.password,
            }
            const result = await this.userService.login(dto)
            res.setHeader('Authorization',`Bearer ${result.token}`) //  no 
            return res.status(200).json({success:true,data:result.user}) // common response modal
        } catch (error) {
            next(error)
        }
    };
    getUsers = async (req:Request,res:Response,next:NextFunction)=> {
        try{
            const result = await this.userService.getUsers()
            return res.status(200).json({success:true,data:result.users})
        }catch(err){
            next (err)
        }
    }


}
