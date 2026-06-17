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
import { ComplexService } from './complex.service';
import { CreateComplexDto } from './dto/create-complex.dto';
import { UpdateComplexDto } from './dto/update-complex.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Complexes')
@Controller('complexes')
export class ComplexController {
  constructor(private readonly complexService: ComplexService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un complexe' })
  @ApiResponse({ status: 201, description: 'Complexe créé.' })
  create(@Body() dto: CreateComplexDto) {
    return this.complexService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les complexes' })
  findAll() {
    return this.complexService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un complexe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.complexService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un complexe' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateComplexDto,
  ) {
    return this.complexService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un complexe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.complexService.remove(id);
  }
}