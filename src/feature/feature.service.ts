import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { UpdateFeatureDto } from './dto/update-feature.dto';

@Injectable()
export class FeatureService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFeatureDto) {
    const existing = await this.prisma.feature.findFirst({
      where: {
        OR: [{ slug: dto.slug }, { name: dto.name }],
      },
    });

    if (existing) {
      throw new ConflictException('Une feature avec ce nom ou ce slug existe déjà.');
    }

    return this.prisma.feature.create({
      data: {
        ...dto,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async findAll() {
    return this.prisma.feature.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const feature = await this.prisma.feature.findUnique({ where: { id } });

    if (!feature) {
      throw new NotFoundException('Feature introuvable.');
    }

    return feature;
  }

  async update(id: number, dto: UpdateFeatureDto) {
    await this.findOne(id);

    if (dto.slug || dto.name) {
      const existing = await this.prisma.feature.findFirst({
        where: {
          id: { not: id },
          OR: [
            ...(dto.slug ? [{ slug: dto.slug }] : []),
            ...(dto.name ? [{ name: dto.name }] : []),
          ],
        },
      });

      if (existing) {
        throw new ConflictException('Une autre feature utilise déjà ce nom ou ce slug.');
      }
    }

    return this.prisma.feature.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.feature.delete({
      where: { id },
    });
  }
}