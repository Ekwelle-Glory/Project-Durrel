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
import { ResidenceService } from './residence.service';
import { CreateResidenceDto } from './dto/create-residence.dto';
import { UpdateResidenceDto } from './dto/update-residence.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Residences')
@Controller('residences')
export class ResidenceController {
  constructor(private readonly residenceService: ResidenceService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une résidence' })
  @ApiResponse({ status: 201, description: 'Résidence créée.' })
  create(@Body() dto: CreateResidenceDto) {
    return this.residenceService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les résidences' })
  findAll() {
    return this.residenceService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une résidence' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.residenceService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une résidence' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateResidenceDto,
  ) {
    return this.residenceService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une résidence' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.residenceService.remove(id);
  }
}