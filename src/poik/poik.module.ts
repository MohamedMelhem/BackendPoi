import { Module } from '@nestjs/common';
import { PoikService } from './poik.service.js';
import { PoikController } from './poik.controller.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports : [PrismaModule],
  controllers: [PoikController],
  providers: [PoikService],
})
export class PoikModule {}
