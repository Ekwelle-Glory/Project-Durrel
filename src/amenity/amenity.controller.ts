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
import { AmenityService } from './amenity.service';
import { CreateAmenityDto } from './dto/create-amenity.dto';
import { UpdateAmenityDto } from './dto/update-amenity.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Amenities')
@Controller('amenities')
export class AmenityController {
  constructor(private readonly amenityService: AmenityService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une commodité' })
  @ApiResponse({ status: 201, description: 'Commodité créée.' })
  create(@Body() dto: CreateAmenityDto) {
    return this.amenityService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les commodités' })
  findAll() {
    return this.amenityService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une commodité' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.amenityService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une commodité' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAmenityDto,
  ) {
    return this.amenityService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une commodité' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.amenityService.remove(id);
  }
}