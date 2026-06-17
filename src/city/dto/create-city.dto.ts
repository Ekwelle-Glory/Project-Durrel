import { IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCityDto {
    @ApiProperty({
        example: 'Douala',
        description: 'Nom de la ville',
    })
    @IsString()
    name: string;

    @ApiProperty({
        example: 'douala',
        description: 'Slug de la ville',
    })
    @IsString()
    slug: string;

    @ApiProperty({
        example: 1,
        description: 'Identifiant du pays associé',
    })
    @IsInt()
    countryId: number;
}