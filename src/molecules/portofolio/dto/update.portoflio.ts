import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { CreateDataTranferPortofolio } from "./createPortofolio.dto.js";
import {Type} from "class-transformer"

class usersOBJECT {
    id : number;
    email : string;
}
export class UpdateDataTranferPortofolio implements CreateDataTranferPortofolio {
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    nama_portofolio : string;
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    link_portofolio : string;
    @IsString()
    @IsOptional()
    @MinLength(1)
    @MaxLength(255)
    image_deskripsi : string;
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    deskripsi : string;
    @Type(() =>  usersOBJECT)
    user : usersOBJECT
}