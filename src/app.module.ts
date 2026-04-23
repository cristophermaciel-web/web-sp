import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { PartsModule } from './parts/parts.module';
import { BiModule } from './bi/bi.module';
import { GisModule } from './gis/gis.module';
import { ShiftsModule } from './shifts/shifts.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.NEST_DATABASE_HOST || 'localhost',
      port: +process.env.NEST_DATABASE_PORT || 5432,
      username: process.env.NEST_DATABASE_USERNAME || 'postgres',
      password: process.env.NEST_DATABASE_PASSWORD || 'your_password',
      database: process.env.NEST_DATABASE_NAME || 'seguridad_publica',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
    }),
    AuthModule,
    PartsModule,
    BiModule,
    GisModule,
    ShiftsModule,
  ],
})
export class AppModule {}