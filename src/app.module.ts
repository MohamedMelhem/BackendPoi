import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PoikModule } from './poik/poik.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PoikModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
