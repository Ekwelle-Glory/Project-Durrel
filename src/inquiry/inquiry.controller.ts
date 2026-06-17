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
import { InquiryService } from './inquiry.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryDto } from './dto/update-inquiry.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Inquiries')
@Controller('inquiries')
export class InquiryController {
  constructor(private readonly inquiryService: InquiryService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une demande' })
  @ApiResponse({ status: 201, description: 'Demande créée.' })
  create(@Body() dto: CreateInquiryDto) {
    return this.inquiryService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les demandes' })
  findAll() {
    return this.inquiryService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une demande' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inquiryService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une demande' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInquiryDto,
  ) {
    return this.inquiryService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une demande' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inquiryService.remove(id);
  }
}