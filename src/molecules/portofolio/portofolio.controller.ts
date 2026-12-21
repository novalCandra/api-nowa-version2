import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { PortofolioService } from "./portofolio.service.js";
import { UpdateDataTranferPortofolio } from "./dto/update.portoflio.js";
import { CreateDataTranferPortofolio } from "./dto/createPortofolio.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "node:path";
@Controller()
export class PortofolioController {
    constructor(private readonly portofolioService : PortofolioService){}
    @Get('/portofolio')
    GetAllPortofolio(){
        return this.portofolioService.servicePortofolioGet()
    }

    @Post('/create-portofolio')
    @UseInterceptors(FileInterceptor("image_deskripsi", {
        storage : diskStorage({
            destination: './uploads',
        filename(req, file, cb) {
            const unique = Date.now() + ` - ` + Math.round(Math.random() * 1e9);
            cb(null, `${unique}${extname(file.originalname)}`)
        },
        })
    }))
    PostPortofolio(@Body() createDto: CreateDataTranferPortofolio,
    @UploadedFile() file : Express.Multer.File){
        return this.portofolioService.servicePortofolioCreate({
            ...createDto,
           image_deskripsi : `./uploads/${file?.filename}` 
        })
    }

    @Patch('/update-portofolio/:id')
    @UseInterceptors(FileInterceptor("image_deskripsi", {
        storage : diskStorage({
            destination: './uploads',
        filename(req, file, cb) {
            const unique = Date.now() + ` - ` + Math.round(Math.random() * 1e9);
            cb(null, `${unique}${extname(file.originalname)}`)
        },
        })
    }))
    PatchPortofolio(@Param("id", ParseIntPipe) id : number, @Body() updateDto : UpdateDataTranferPortofolio, @UploadedFile() file : Express.Multer.File){
       return this.portofolioService.servicePortofolioUpdate(id, {
        ...updateDto,
        image_deskripsi : `./uploads/${file?.filename}`
       })
    }

    @Delete('/portofolio/:id')
    DeletePortofolio(@Param("id", ParseIntPipe) id : number){
        return this.portofolioService.servicePortofolioDelete(id)
    }
}