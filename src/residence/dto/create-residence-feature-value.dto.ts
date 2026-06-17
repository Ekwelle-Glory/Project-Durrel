import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateResidenceFeatureValueDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  featureId!: number;

  @ApiProperty({ example: '280' })
  @IsString()
  @IsNotEmpty()
  value!: string;
}