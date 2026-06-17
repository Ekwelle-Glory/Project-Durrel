import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CountryService } from './country.service';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Pays')
@Controller('pays')
export class CountryController {
  constructor(private readonly countryService: CountryService) {}

  @Post()
  @ApiOperation ({ summary: 'Créer un nouveau pays' })
  @ApiBody({ type: CreateCountryDto })
  @ApiResponse({ status: 201, description: 'Pays créé avec succès' })
  create(@Body() createCountryDto: CreateCountryDto) {
    return this.countryService.create(createCountryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les pays' })
  @ApiResponse({ status: 200, description: 'Liste des pays' })
  findAll() {
    return this.countryService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un pays par son identifiant' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Pays trouvé' })
  @ApiResponse({ status: 404, description: 'Pays non trouvé' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.countryService.findOne(id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateCountryDto })
  @ApiOperation({ summary: 'Mettre à jour un pays' })
  @ApiResponse({ status: 200, description: 'Pays mis à jour' })
  update
  (
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateCountryDto: UpdateCountryDto
  ){
    return this.countryService.update(id, updateCountryDto);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Supprimer un pays' })
  @ApiResponse({ status: 200, description: 'Pays supprimé' })
  @ApiResponse({ status: 404, description: 'Pays non trouvé' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.countryService.remove(id);
  }
}
