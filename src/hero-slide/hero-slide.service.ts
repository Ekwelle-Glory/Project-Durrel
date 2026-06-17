import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';

@Injectable()
export class HeroSlideService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateHeroSlideDto) {
    return this.prisma.heroSlide.create({
      data: {
        ...dto,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async findAll() {
    return this.prisma.heroSlide.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const slide = await this.prisma.heroSlide.findUnique({ where: { id } });

    if (!slide) {
      throw new NotFoundException('Slide introuvable.');
    }

    return slide;
  }

  async update(id: number, dto: UpdateHeroSlideDto) {
    await this.findOne(id);

    return this.prisma.heroSlide.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.heroSlide.delete({
      where: { id },
    });
  }
}