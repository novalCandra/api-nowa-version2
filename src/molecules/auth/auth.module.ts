import "dotenv/config"
import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.js";
import { DatabaseModule } from "../../infarstructur/database.module.js";
import { AuthService } from "./auth.service.js";
import { AuthRepository } from "./repo/auth.repository.js";
import { PasswordHasher } from "@nestjs/authentication";
import { JwtModule } from "@nestjs/jwt";

@Module({
    providers : [AuthService, AuthRepository, {
        provide : PasswordHasher, useFactory : () => new PasswordHasher()
    }],
    exports : [AuthService],
    controllers :[AuthController],
    imports : [DatabaseModule,
        JwtModule.register({
            secret : process.env.JWT_SECRET
        })  
    ]
})

export class AuthModule{}