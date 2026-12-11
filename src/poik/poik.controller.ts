import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoikService } from './poik.service.js';
import { CreatePoikDto } from './dto/create-poik.dto.js';
import { UpdatePoikDto } from './dto/update-poik.dto.js';

@Controller('poik')
export class PoikController {
  constructor(private readonly poikService: PoikService) {}

  @Post()
  create(@Body() createPoikDto: CreatePoikDto) {
    return this.poikService.create(createPoikDto);
  }

  @Get()
  findAll() {
    return this.poikService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.poikService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoikDto: UpdatePoikDto) {
    return this.poikService.update(+id, updatePoikDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poikService.remove(+id);
  }
}
