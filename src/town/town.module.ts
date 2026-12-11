import { Module } from '@nestjs/common';
import { TownService } from './town.service.js';
import { TownController } from './town.controller.js';

@Module({
  controllers: [TownController],
  providers: [TownService],
})
export class TownModule {}
