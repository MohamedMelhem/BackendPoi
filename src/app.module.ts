import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PoikModule } from './poik/poik.module.js';
import { TownModule } from './town/town.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PoikModule, TownModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
