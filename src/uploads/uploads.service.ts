import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'supabase/supabase.service';

@Injectable()
export class UploadsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async uploadHeroSlideImage(file: Express.Multer.File) {
    return this.supabaseService.uploadImage(
      file.buffer,
      file.originalname,
      'hero-slides',
    );
  }

  async uploadComplexImage(file: Express.Multer.File) {
    return this.supabaseService.uploadImage(
      file.buffer,
      file.originalname,
      'complex-images',
    );
  }

  async uploadResidenceImage(file: Express.Multer.File) {
    return this.supabaseService.uploadImage(
      file.buffer,
      file.originalname,
      'residence-images',
    );
  }

  async uploadAmenityImage(file: Express.Multer.File) {
    return this.supabaseService.uploadImage(
      file.buffer,
      file.originalname,
      'amenities',
    );
  }
}