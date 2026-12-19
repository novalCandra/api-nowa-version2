import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class AuthDtoRegister{
    @IsEmail()
    @MinLength(8)
    @MaxLength(25)
    email : string;
    @IsString()
    @MinLength(8)
    @MaxLength(255)
    name : string;
    @IsString()
    @MinLength(8)
    @MaxLength(255)
    password : string;
}

export class AuthDtoLogin {
    @IsEmail()
    @MinLength(8)
    @MaxLength(25)
    email : string;
}