import { Body, Injectable } from "@nestjs/common";
import { PortofolioRepository } from "./repo/portofolio.repository.js";
import { UpdateDataTranferPortofolio } from "./dto/update.portoflio.js";
import { CreateDataTranferPortofolio } from "./dto/createPortofolio.dto.js";

@Injectable()
export class PortofolioService{
    constructor (private readonly repositoryPortofolio : PortofolioRepository){}

    servicePortofolioGet(){
        return this.repositoryPortofolio.getAllDataPortofolio()
    }

    servicePortofolioCreate(@Body() createDto: CreateDataTranferPortofolio){
        return this.repositoryPortofolio.createDataPortofolio(createDto)
    }

    servicePortofolioUpdate(@Body() id : number,updateDto : UpdateDataTranferPortofolio){
        return this.repositoryPortofolio.updateDataPortofolio(id, updateDto)
    }

    servicePortofolioDelete(id : number){
        return this.repositoryPortofolio.deleteDataPortofolio(id)
    }
}