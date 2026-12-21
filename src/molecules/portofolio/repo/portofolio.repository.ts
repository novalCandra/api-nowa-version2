import { Injectable, UnauthorizedException } from '@nestjs/common';
import { DatabaseService } from '../../../infarstructur/database.service.js';
import { UpdateDataTranferPortofolio } from '../dto/update.portoflio.js';
import { CreateDataTranferPortofolio } from '../dto/createPortofolio.dto.js';

@Injectable()
export class PortofolioRepository {
  constructor(private readonly databaservice: DatabaseService) {}

  async getAllDataPortofolio() {
    const getPortofolio = await this.databaservice.portofolio.findMany({
      include: {
        user: true,
      },
    });

    if (!getPortofolio) {
      throw new UnauthorizedException(`It's not data Portofolio`);
    }

    return {
      statusCode: 200,
      status: true,
      message: 'success All Portofolio',
      data : {
        ...getPortofolio
      }
    };
  }

  async createDataPortofolio(createDto: CreateDataTranferPortofolio) {
    const createPortofolio = await this.databaservice.portofolio.create({
      data: {
        nama_portofolio: createDto.nama_portofolio,
        link_portofolio: createDto.link_portofolio,
        image_deskripsi: createDto.image_deskripsi,
        deskripsi: createDto.deskripsi,
        id_user : 1
      }
    });

    console.log(createPortofolio)

    if(!createPortofolio){
        throw new UnauthorizedException(`Gagal Create Portofolio`)
    }

    return {
        statusCode : 201,
        status  : true,
        message : "success create portofolio"
    }
  }


  async updateDataPortofolio (id : number, updateDto : UpdateDataTranferPortofolio){
    const updatePortofolio = await this.databaservice.portofolio.update({
        data : {
            nama_portofolio: updateDto.nama_portofolio,
            link_portofolio: updateDto.link_portofolio,
            image_deskripsi: updateDto.image_deskripsi,
            deskripsi: updateDto.deskripsi,
            id_user : 1
        },
        where : {
           id 
        }
    })


    if(!updatePortofolio){
        throw new UnauthorizedException(`Gagal Update Portofolio`)
    }

    return {
        statusCode : 201,
        status : true,
        message : "success update portofolio",
        data : {
            ...updatePortofolio
        }
    }
  }

  async deleteDataPortofolio(id : number) {
    const deletePortofolio = await this.databaservice.portofolio.delete({
        where : {
            id : id
        }
    })

    if(!deletePortofolio){
        throw new UnauthorizedException(`Gagal Delete Portofolio`)
    }

    return {
        statusCode : 201,
        status : true,
        message : "success delete portofolio"
    }
  }
}
