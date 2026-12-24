import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateService } from './create.service.js';
import { CreateCreateDto } from './dto/create-create.dto.js';
import { UpdateCreateDto } from './dto/update-create.dto.js';

@Controller('create')
export class CreateController {
  constructor(private readonly createService: CreateService) {}

  @Post()
  create(@Body() createCreateDto: CreateCreateDto) {
    return this.createService.create(createCreateDto);
  }
}
