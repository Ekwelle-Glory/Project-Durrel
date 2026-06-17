import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateResidenceDto } from './dto/create-residence.dto';
import { UpdateResidenceDto } from './dto/update-residence.dto';

@Injectable()
export class ResidenceService {
  constructor(private readonly prisma: PrismaService) { }

  private async ensureComplexExists(complexId: number) {
    const complex = await this.prisma.complex.findUnique({ where: { id: complexId } });
    if (!complex) throw new NotFoundException('Complexe introuvable.');
  }

  private async ensureAmenitiesExist(ids: number[]) {
    if (!ids?.length) return;
    const count = await this.prisma.amenity.count({ where: { id: { in: ids } } });
    if (count !== ids.length) {
      throw new BadRequestException('Une ou plusieurs commodités sont invalides.');
    }
  }

  private async ensureFeaturesExist(ids: number[]) {
    if (!ids?.length) return;
    const count = await this.prisma.feature.count({ where: { id: { in: ids } } });
    if (count !== ids.length) {
      throw new BadRequestException('Une ou plusieurs features sont invalides.');
    }
  }

  async create(dto: CreateResidenceDto) {
    await this.ensureComplexExists(dto.complexId);
    await this.ensureAmenitiesExist(dto.amenityIds ?? []);
    await this.ensureFeaturesExist((dto.featureValues ?? []).map((f) => f.featureId));

    const existing = await this.prisma.residence.findFirst({
      where: {
        OR: [{ slug: dto.slug }, { title: dto.title }],
      },
    });

    if (existing) {
      throw new ConflictException('Une résidence avec ce titre ou ce slug existe déjà.');
    }

    const { amenityIds, featureValues, images, ...rest } = dto;

    return this.prisma.residence.create({
      data: {
        ...rest,
        currency: dto.currency ?? 'MAD',
        status: dto.status ?? 'PUBLISHED',
        isFeatured: dto.isFeatured ?? false,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
        amenities: amenityIds?.length
          ? {
            create: amenityIds.map((amenityId) => ({ amenityId })),
          }
          : undefined,
        featureValues: featureValues?.length
          ? {
            create: featureValues.map((item) => ({
              featureId: item.featureId,
              value: item.value,
            })),
          }
          : undefined,
        images: images?.length
          ? {
            create: images.map((img) => ({
              imagePath: img.imagePath,
              isMain: img.isMain ?? false,
              isActive: img.isActive ?? true,
              sortOrder: img.sortOrder ?? 0,
            })),
          }
          : undefined,
      },
      include: {
        complex: true,
        amenities: { include: { amenity: true } },
        featureValues: { include: { feature: true } },
        images: true,
      },
    });
  }

  async findAll() {
    return this.prisma.residence.findMany({
      include: {
        complex: true,
        amenities: { include: { amenity: true } },
        featureValues: { include: { feature: true } },
        images: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const residence = await this.prisma.residence.findUnique({
      where: { id },
      include: {
        complex: true,
        amenities: { include: { amenity: true } },
        featureValues: { include: { feature: true } },
        images: true,
      },
    });

    if (!residence) {
      throw new NotFoundException('Résidence introuvable.');
    }

    return residence;
  }

  async update(id: number, dto: UpdateResidenceDto) {
    await this.findOne(id);

    if (dto.complexId) {
      await this.ensureComplexExists(dto.complexId);
    }

    if (dto.amenityIds) {
      await this.ensureAmenitiesExist(dto.amenityIds);
    }

    if (dto.featureValues) {
      await this.ensureFeaturesExist(dto.featureValues.map((f) => f.featureId));
    }

    if (dto.slug || dto.title) {
      const existing = await this.prisma.residence.findFirst({
        where: {
          id: { not: id },
          OR: [
            ...(dto.slug ? [{ slug: dto.slug }] : []),
            ...(dto.title ? [{ title: dto.title }] : []),
          ],
        },
      });

      if (existing) {
        throw new ConflictException('Une autre résidence utilise déjà ce titre ou ce slug.');
      }
    }

    const { amenityIds, featureValues, images, ...rest } = dto;

    return this.prisma.$transaction(async (tx) => {
      if (amenityIds) {
        await tx.residenceAmenity.deleteMany({ where: { residenceId: id } });
      }

      if (featureValues) {
        await tx.residenceFeatureValue.deleteMany({ where: { residenceId: id } });
      }

      if (images) {
        await tx.residenceImage.deleteMany({ where: { residenceId: id } });
      }

      return tx.residence.update({
        where: { id },
        data: {
          ...rest,
          amenities: amenityIds?.length
            ? {
              create: amenityIds.map((amenityId) => ({ amenityId })),
            }
            : undefined,
          featureValues: featureValues?.length
            ? {
              create: featureValues.map((item) => ({
                featureId: item.featureId,
                value: item.value,
              })),
            }
            : undefined,
          images: images?.length
            ? {
              create: images.map((img) => ({
                imagePath: img.imagePath,
                isMain: img.isMain ?? false,
                isActive: img.isActive ?? true,
                sortOrder: img.sortOrder ?? 0,
              })),
            }
            : undefined,
        },
        include: {
          complex: true,
          amenities: { include: { amenity: true } },
          featureValues: { include: { feature: true } },
          images: true,
        },
      });
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.residence.delete({
      where: { id },
    });
  }
}