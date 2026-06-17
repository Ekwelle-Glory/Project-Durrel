import { Module } from '@nestjs/common';
import { ComplexService } from './complex.service';
import { ComplexController } from './complex.controller';

@Module({
  controllers: [ComplexController],
  providers: [ComplexService],
})
export class ComplexModule {}
