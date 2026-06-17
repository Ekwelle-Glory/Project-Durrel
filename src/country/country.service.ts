import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CountryService {

  constructor(private prisma: PrismaService) { }

  async create(createCountryDto: CreateCountryDto) {
    return this.prisma.country.create({
      data: createCountryDto,
    });
  }

  async findAll() {
    return this.prisma.country.findMany({
      include: {
        cities: true,
      },
    });
  }

  async findOne(id: number) {
    const country = await this.prisma.country.findUnique({
      where: { id },
      include: { cities: true },
    });

    if (!country) {
      throw new NotFoundException('Pays non trouvé');
    }

    return country;
  }

  async update(id: number, updateCountryDto: UpdateCountryDto) {
    await this.findOne(id);

    return this.prisma.country.update({
      where: { id },
      data: updateCountryDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.country.delete({
      where: { id },
    });
  }
}
