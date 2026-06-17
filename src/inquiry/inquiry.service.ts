import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryDto } from './dto/update-inquiry.dto';

@Injectable()
export class InquiryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateInquiryDto) {
    let complex: any = null;
    let residence: any = null;

    if (dto.complexId) {
      complex = await this.prisma.complex.findUnique({
        where: { id: dto.complexId },
      });

      if (!complex) {
        throw new NotFoundException('Complexe introuvable.');
      }
    }

    if (dto.residenceId) {
      residence = await this.prisma.residence.findUnique({
        where: { id: dto.residenceId },
      });

      if (!residence) {
        throw new NotFoundException('Résidence introuvable.');
      }
    }

    if (dto.complexId && dto.residenceId && residence?.complexId !== dto.complexId) {
      throw new BadRequestException(
        'La résidence sélectionnée n’appartient pas au complexe fourni.',
      );
    }

    return this.prisma.inquiry.create({
      data: {
        ...dto,
        status: 'NEW',
      },
      include: {
        complex: true,
        residence: true,
      },
    });
  }

  async findAll() {
    return this.prisma.inquiry.findMany({
      include: {
        complex: true,
        residence: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const inquiry = await this.prisma.inquiry.findUnique({
      where: { id },
      include: {
        complex: true,
        residence: true,
      },
    });

    if (!inquiry) {
      throw new NotFoundException('Demande introuvable.');
    }

    return inquiry;
  }

  async update(id: number, dto: UpdateInquiryDto) {
    await this.findOne(id);

    return this.prisma.inquiry.update({
      where: { id },
      data: dto,
      include: {
        complex: true,
        residence: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.inquiry.delete({
      where: { id },
    });
  }
}