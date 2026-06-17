import { ApiProperty } from "@nestjs/swagger";
import { IsString, Min, MinLength } from "class-validator";

export class CreateCountryDto {
    @ApiProperty({
        example: 'France',
        description: 'Nom du pays',
    })
    @IsString()
    @MinLength(2)
    name: string;

    @ApiProperty({
        example: 'FR',
        description: 'Code du pays',
    })
    @IsString()
    @MinLength(2)
    code: string;
}
