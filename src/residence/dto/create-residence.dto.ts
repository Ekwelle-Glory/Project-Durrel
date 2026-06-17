import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ResidenceStatus, ResidenceType } from '@prisma/client';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateResidenceFeatureValueDto } from './create-residence-feature-value.dto';
import { CreateResidenceImageDto } from './create-residence-image.dto';

export class CreateResidenceDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  complexId!: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ enum: ResidenceType })
  @IsEnum(ResidenceType)
  type!: ResidenceType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: '4200000.00' })
  @IsOptional()
  @IsString()
  price?: string;

  @ApiPropertyOptional({ example: 'MAD', default: 'MAD' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  coverImage?: string;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @IsArray()
  amenityIds?: number[];

  @ApiPropertyOptional({ type: [CreateResidenceFeatureValueDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateResidenceFeatureValueDto)
  featureValues?: CreateResidenceFeatureValueDto[];

  @ApiPropertyOptional({ type: [CreateResidenceImageDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateResidenceImageDto)
  images?: CreateResidenceImageDto[];

  @ApiPropertyOptional({ enum: ResidenceStatus, default: ResidenceStatus.PUBLISHED })
  @IsOptional()
  @IsEnum(ResidenceStatus)
  status?: ResidenceStatus;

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