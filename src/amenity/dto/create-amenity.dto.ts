import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AmenityCategory } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAmenityDto {
  @ApiProperty({ example: 'Spa & Bien-être' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'spa-bien-etre' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ enum: AmenityCategory })
  @IsEnum(AmenityCategory)
  category!: AmenityCategory;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imagePath?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  sortOrder?: number;
}