import { Module } from '@nestjs/common';
import { GisService } from './gis.service';

@Module({
  providers: [GisService]
})
export class GisModule {}
