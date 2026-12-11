import { Injectable } from '@nestjs/common';
import { CreatePoikDto } from './dto/create-poik.dto.js';
import { UpdatePoikDto } from './dto/update-poik.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoikService {
  constructor(private readonly db: PrismaService) {}


  create(createPoikDto: CreatePoikDto) {
  return this.db.poi.create({ data : createPoikDto })
  }

  findAll() {
    return this.db.poi.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} poik`;
  }

  update(id: number, updatePoikDto: UpdatePoikDto) {
    return `This action updates a #${id} poik`;
  }

  remove(id: number) {
    return `This action removes a #${id} poik`;
  }
}
