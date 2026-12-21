import { Module } from "@nestjs/common";
import { PortofolioController } from "./portofolio.controller.js";
import { DatabaseModule } from "../../infarstructur/database.module.js";
import { PortofolioRepository } from "./repo/portofolio.repository.js";
import { PortofolioService } from "./portofolio.service.js";

@Module({
    controllers : [PortofolioController],
    imports : [DatabaseModule],
    providers: [PortofolioRepository, PortofolioService],
    exports : [PortofolioModule]
    
})

export class PortofolioModule {}