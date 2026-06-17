import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InquiryType } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateInquiryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  complexId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  residenceId?: number;

  @ApiProperty({ enum: InquiryType, default: InquiryType.INFORMATION })
  @IsEnum(InquiryType)
  inquiryType!: InquiryType;

  @ApiProperty()
  @IsString()
  fullName!: string;

  @ApiProperty()
  @IsEmail()
  email!: string;

  @ApiProperty()
  @IsString()
  phone!: string;

  @ApiProperty()
  @IsString()
  @MinLength(5)
  message!: string;
}