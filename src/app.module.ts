import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './molecules/auth/auth.module.js';
import { DatabaseModule } from './infarstructur/database.module.js';
import { PortofolioModule } from './molecules/portofolio/portofolio.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    PortofolioModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
