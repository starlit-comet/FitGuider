import { Request, Response, NextFunction, response } from "express";
import { IUserService } from "../../interfaces/services/IUserService";
import { CreateUserDTO } from "../../DTOs/user/createUser.dto";
import { LoginUserDTO } from "@/DTOs/user/loginUser.dto";
import { responseService } from "../../common/services/response.services";
import { HTTP_STATUS } from "../../common/constants/httpStatus";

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
            // return res.status(HTTP_STATUS.CREATED).json({ success: true, data: result.user, });
            return responseService.success(res,result.user,'User Created',HTTP_STATUS.CREATED)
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
            // return res.status(200).json({success:true,data:result.user})
            return responseService.success(res,result.user,'User Fetched',HTTP_STATUS.OK)
        } catch (error) {
            next(error)
        }
    }
}
