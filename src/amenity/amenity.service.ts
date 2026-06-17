import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAmenityDto } from './dto/create-amenity.dto';
import { UpdateAmenityDto } from './dto/update-amenity.dto';

@Injectable()
export class AmenityService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: CreateAmenityDto) {
    const existing = await this.prisma.amenity.findFirst({
      where: {
        OR: [{ slug: dto.slug }, { name: dto.name }],
      },
    });

    if (existing) {
      throw new ConflictException('Une commodité avec ce nom ou ce slug existe déjà.');
    }

    return this.prisma.amenity.create({
      data: {
        ...dto,
        isFeatured: dto.isFeatured ?? false,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async findAll() {
    return this.prisma.amenity.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const amenity = await this.prisma.amenity.findUnique({
      where: { id },
      include: {
        complexes: true,
        residences: true,
      },
    });

    if (!amenity) {
      throw new NotFoundException('Commodité introuvable.');
    }

    return amenity;
  }

  async update(id: number, dto: UpdateAmenityDto) {
    await this.findOne(id);

    if (dto.slug || dto.name) {
      const existing = await this.prisma.amenity.findFirst({
        where: {
          id: { not: id },
          OR: [
            ...(dto.slug ? [{ slug: dto.slug }] : []),
            ...(dto.name ? [{ name: dto.name }] : []),
          ],
        },
      });

      if (existing) {
        throw new ConflictException('Une autre commodité utilise déjà ce nom ou ce slug.');
      }
    }

    return this.prisma.amenity.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.amenity.delete({
      where: { id },
    });
  }
}