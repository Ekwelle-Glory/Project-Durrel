import { Module } from '@nestjs/common';
import { UploadsService } from './uploads.service';
import { UploadsController } from './uploads.controller';
import { SupabaseService } from 'supabase/supabase.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [UploadsController],
  providers: [UploadsService, SupabaseService, PrismaService],
})
export class UploadsModule {}
