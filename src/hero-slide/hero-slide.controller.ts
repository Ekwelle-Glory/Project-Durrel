import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { HeroSlideService } from './hero-slide.service';
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Hero Slides')
@Controller('hero-slides')
export class HeroSlideController {
  constructor(private readonly heroSlideService: HeroSlideService) { }

  @Post()
  @ApiOperation({ summary: 'Créer un slide hero' })
  @ApiResponse({ status: 201, description: 'Slide créé.' })
  create(@Body() dto: CreateHeroSlideDto) {
    return this.heroSlideService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les slides hero' })
  findAll() {
    return this.heroSlideService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un slide hero' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.heroSlideService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un slide hero' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHeroSlideDto,
  ) {
    return this.heroSlideService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un slide hero' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.heroSlideService.remove(id);
  }
}