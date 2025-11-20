import { Request, Response, NextFunction } from "express";
import { IUserService } from "../interfaces/services/IUserService";
import { CreateUserDTO } from "../DTOs/user/createUser.dto";
import { LoginUserDTO } from "@/DTOs/user/loginUser.dto";

export class AuthController {
    private userService: IUserService;

    constructor(userService: IUserService) {
        this.userService = userService;
    }

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dto: CreateUserDTO = {
                name: req.body.name,
                email: req.body.email,
                password: req.body.password,
            };
            const result = await this.userService.registerUser(dto);
            result.user.password = "";
            return res.status(201).json({ success: true, data: result.user });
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
            res.setHeader('Authorization',`Bearer ${result.token}`)
            return res.status(200).json({success:true,data:result.user})
        } catch (error) {
            next(error)
        }
    }
}
