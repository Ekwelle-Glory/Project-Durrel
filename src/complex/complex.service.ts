import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComplexDto } from './dto/create-complex.dto';
import { UpdateComplexDto } from './dto/update-complex.dto';

@Injectable()
export class ComplexService {
  constructor(private readonly prisma: PrismaService) { }

  private async ensureCityExists(cityId: number) {
    const city = await this.prisma.city.findUnique({ where: { id: cityId } });
    if (!city) throw new NotFoundException('Ville introuvable.');
  }

  private async ensureAmenitiesExist(ids: number[]) {
    if (!ids?.length) return;

    const count = await this.prisma.amenity.count({
      where: { id: { in: ids } },
    });

    if (count !== ids.length) {
      throw new BadRequestException('Une ou plusieurs commodités sont invalides.');
    }
  }

  async create(dto: CreateComplexDto) {
    await this.ensureCityExists(dto.cityId);
    await this.ensureAmenitiesExist(dto.amenityIds ?? []);

    const existing = await this.prisma.complex.findFirst({
      where: {
        OR: [{ slug: dto.slug }, { name: dto.name }],
      },
    });

    if (existing) {
      throw new ConflictException('Un complexe avec ce nom ou ce slug existe déjà.');
    }

    const { amenityIds, images, ...rest } = dto;

    return this.prisma.complex.create({
      data: {
        ...rest,
        isFeatured: dto.isFeatured ?? false,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
        images: images?.length
          ? {
            create: images.map((img) => ({
              imagePath: img.imagePath ?? '',
              isMain: img.isMain ?? false,
              isActive: img.isActive ?? true,
              sortOrder: img.sortOrder ?? 0,
            })),
          }
          : undefined,
        amenities: amenityIds?.length
          ? {
            create: amenityIds.map((amenityId) => ({
              amenityId,
            })),
          }
          : undefined,
      },
      include: {
        city: true,
        images: true,
        amenities: {
          include: { amenity: true },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.complex.findMany({
      include: {
        city: true,
        images: true,
        amenities: {
          include: { amenity: true },
        },
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const complex = await this.prisma.complex.findUnique({
      where: { id },
      include: {
        city: true,

        images: {
          orderBy: {
            sortOrder: 'asc',
          },
        },

        residences: {
          include: {
            images: {
              where: {
                isActive: true,
              },
              orderBy: {
                sortOrder: 'asc',
              },
            },
          },
          orderBy: {
            sortOrder: 'asc',
          },
        },

        amenities: {
          include: {
            amenity: true,
          },
        },
      },
    });

    if (!complex) {
      throw new NotFoundException('Complexe introuvable.');
    }

    return complex;
  }

  async update(id: number, dto: UpdateComplexDto) {
    await this.findOne(id);

    if (dto.cityId) {
      await this.ensureCityExists(dto.cityId);
    }

    if (dto.amenityIds) {
      await this.ensureAmenitiesExist(dto.amenityIds);
    }

    if (dto.slug || dto.name) {
      const existing = await this.prisma.complex.findFirst({
        where: {
          id: { not: id },
          OR: [
            ...(dto.slug ? [{ slug: dto.slug }] : []),
            ...(dto.name ? [{ name: dto.name }] : []),
          ],
        },
      });

      if (existing) {
        throw new ConflictException('Un autre complexe utilise déjà ce nom ou ce slug.');
      }
    }

    const { amenityIds, images, ...rest } = dto;

    return this.prisma.$transaction(async (tx) => {
      if (amenityIds) {
        await tx.complexAmenity.deleteMany({ where: { complexId: id } });
      }

      if (images) {
        await tx.complexImage.deleteMany({ where: { complexId: id } });
      }

      return tx.complex.update({
        where: { id },
        data: {
          ...rest,
          amenities: amenityIds?.length
            ? {
              create: amenityIds.map((amenityId) => ({ amenityId })),
            }
            : undefined,
          images: images?.length
            ? {
              create: images.map((img) => ({
                imagePath: img.imagePath ?? '',
                isMain: img.isMain ?? false,
                isActive: img.isActive ?? true,
                sortOrder: img.sortOrder ?? 0,
              })),
            }
            : undefined,
        },
        include: {
          city: true,
          images: true,
          amenities: {
            include: { amenity: true },
          },
        },
      });
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.complex.delete({
      where: { id },
    });
  }
}