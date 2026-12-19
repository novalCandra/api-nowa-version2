import { Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthDtoLogin, AuthDtoRegister } from "../dto/auth.dto.js";
import { DatabaseService } from "../../../infarstructur/database.service.js";
import { PasswordHasher } from "@nestjs/authentication"
import { JwtService } from "@nestjs/jwt"

@Injectable()
export class AuthRepository{
    constructor (private readonly databaseService : DatabaseService,
        private readonly passwordHasher : PasswordHasher,
        private readonly JwtService : JwtService
    ) {}

    async createRegisterAccount(dtoRegister : AuthDtoRegister){
        const passwordHasher = await this.passwordHasher.hash(dtoRegister.password)
        const users =  await this.databaseService.user.create({
            data : {
                name : dtoRegister.name,
                email : dtoRegister.email,
                password : passwordHasher
            }
        })

        if(!users){
            throw new UnauthorizedException('gagal create accounts')
        }

        return {
            statusCode : 201,
            status : true,
            message : "success create accounts",
            data : {
                name : dtoRegister.name,
                email : dtoRegister.email,
                password : passwordHasher
            }
        }
    }


    async loginAccount(AuthDtoLogin : AuthDtoLogin){
        const usersAccounts = await this.databaseService.user.findFirst({
            where : {
                email : AuthDtoLogin.email
            }
        })
        if(!usersAccounts){
            throw new UnauthorizedException('email is not database')
        }

        let accessjwt = this.JwtService.sign({sub : String(usersAccounts.id)})
        console.log(accessjwt ?? "tidak ada jwt")
        return {
            statusCode : 200,
            message : "success login account",
            status : true,
            data : {
                email : usersAccounts.email,
                token : accessjwt
            }
        }
    }
}