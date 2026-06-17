import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { CityService } from './city.service';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Villes')
@Controller('city')
export class CityController {
  constructor(private readonly cityService: CityService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle ville' })
  @ApiResponse({ status: 201, description: 'Ville créée avec succès' })
  create(@Body() createCityDto: CreateCityDto) {
    return this.cityService.create(createCityDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les villes (optionnellement filtrées par pays)' })
  @ApiQuery({
    name: 'countryId',  
    required: false,
    description: 'Filtrer les villes par identifiant de pays',
    type: Number,
  })
  findAll(@Query('countryId') countryId?: string) {
    return this.cityService.findAll(
      countryId ? parseInt(countryId) : undefined,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une ville par son identifiant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Ville récupérée avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cityService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une ville' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Ville mise à jour avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCityDto: UpdateCityDto) {
    return this.cityService.update(id, updateCityDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une ville' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Ville supprimée avec succès' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cityService.remove(id);
  }
}
