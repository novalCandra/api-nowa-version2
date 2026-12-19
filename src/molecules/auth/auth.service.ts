import { Injectable } from "@nestjs/common";
import { AuthRepository } from "./repo/auth.repository.js";
import { AuthDtoLogin, AuthDtoRegister } from "./dto/auth.dto.js";

@Injectable()
export class AuthService{
    constructor (private readonly repositoryAuth : AuthRepository ){}

   serviceAuthRegister(dtoRegister : AuthDtoRegister){
    return this.repositoryAuth.createRegisterAccount(dtoRegister)
   }

   serviceAuthLogin(AuthDtoLogin : AuthDtoLogin){
    return this.repositoryAuth.loginAccount(AuthDtoLogin)
   }
}