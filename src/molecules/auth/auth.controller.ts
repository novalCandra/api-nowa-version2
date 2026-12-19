import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { AuthDtoLogin, AuthDtoRegister } from "./dto/auth.dto.js";

@Controller('/auth')
export class AuthController{
    constructor(private readonly authService : AuthService){}

    @Post('/register')
    registerUsers(@Body() dtoRegister : AuthDtoRegister){
        return this.authService.serviceAuthRegister(dtoRegister)
    }


    @Post('/login')
    loginUserrs(@Body() AuthDtoLogin : AuthDtoLogin){
        return this.authService.serviceAuthLogin(AuthDtoLogin)
    }
}