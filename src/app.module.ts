import { Module } from '@nestjs/common';
// ex
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CountryModule } from './country/country.module';
import { CityModule } from './city/city.module';
import { FeatureModule } from './feature/feature.module';
import { AmenityModule } from './amenity/amenity.module';
import { HeroSlideModule } from './hero-slide/hero-slide.module';
import { ComplexModule } from './complex/complex.module';
import { ResidenceModule } from './residence/residence.module';
import { InquiryModule } from './inquiry/inquiry.module';
import { UploadsModule } from './uploads/uploads.module';
import { ConfigModule } from '@nestjs/config';
//end

@Module({
  imports: [PrismaModule, ConfigModule.forRoot({isGlobal: true,}), CountryModule, CityModule, FeatureModule, AmenityModule, HeroSlideModule, ComplexModule, ResidenceModule, InquiryModule, UploadsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
