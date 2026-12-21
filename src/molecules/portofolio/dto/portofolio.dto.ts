import { IsString, MaxLength, MinLength } from "class-validator";

export class GetDataTranferPortofolio {
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    link_website : string;
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    image_portofolio : string;   
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    deskripsion: string;
}


