import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import type { Express } from 'express';

@Controller('uploads')
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post('hero-slide')
  @UseInterceptors(FileInterceptor('file'))
  async uploadHeroSlide(@UploadedFile() file: Express.Multer.File) {
    return this.uploadsService.uploadHeroSlideImage(file);
  }

  @Post('amenity')
  @UseInterceptors(FileInterceptor('file'))
  async uploadAmenityImage(@UploadedFile() file: Express.Multer.File) {
    return this.uploadsService.uploadAmenityImage(file);
  }

  @Post('complex-image')
  @UseInterceptors(FileInterceptor('file'))
  async uploadComplexImage(@UploadedFile() file: Express.Multer.File) {
    return this.uploadsService.uploadComplexImage(file);
  }

  @Post('residence-image')
  @UseInterceptors(FileInterceptor('file'))
  async uploadResidenceImage(@UploadedFile() file: Express.Multer.File){
    return this.uploadsService.uploadResidenceImage(file)
  }
}