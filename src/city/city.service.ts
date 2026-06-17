import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CityService {

  constructor(private prisma: PrismaService) {}

  async create(createCityDto: CreateCityDto) {
    return this.prisma.city.create({ 
      data: createCityDto 
    });
  }

  async findAll(countryId?: number) {
    return this.prisma.city.findMany(
      {
        where: {
          ...(countryId && { countryId }),
        },
        include: {
          complexes: true,
        },
        orderBy: {
          name: 'asc',
        },
      }
    );
  }

  async findOne(id: number) {
    const city = await this.prisma.city.findUnique({
      where: { id },
      include: {
        complexes: true,
      },
    });

    if (!city) {
      throw new NotFoundException('City not found');
    }
    
    return city;
  }

  async update(id: number, updateCityDto: UpdateCityDto) {
    const city = await this.prisma.city.findUnique({ 
      where: { id },
      include: {
        complexes: true,
      },
    });
    if (!city) {
      throw new NotFoundException('Ville non trouvée');
    }
    return this.prisma.city.update({ where: { id }, data: updateCityDto });
  }

  async remove(id: number) {
    const city = await this.prisma.city.findUnique({ where: { id } });
    if (!city) {
      throw new NotFoundException('City not found');
    }
    return this.prisma.city.delete({ where: { id } });
  }
}
