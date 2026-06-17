import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FeatureType } from '@prisma/client';
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFeatureDto {
  @ApiProperty({ example: 'Surface' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'surface' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({ enum: FeatureType, example: FeatureType.TEXT })
  @IsEnum(FeatureType)
  type!: FeatureType;

  @ApiPropertyOptional({ example: 'm²' })
  @IsOptional()
  @IsString()
  unit?: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ example: 1, default: 0 })
  @IsOptional()
  @IsInt()
  sortOrder?: number;
}