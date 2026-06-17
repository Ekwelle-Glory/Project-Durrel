import { Module } from '@nestjs/common';
import { HeroSlideService } from './hero-slide.service';
import { HeroSlideController } from './hero-slide.controller';

@Module({
  controllers: [HeroSlideController],
  providers: [HeroSlideService],
})
export class HeroSlideModule {}
