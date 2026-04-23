import { Controller, Post, Delete, Body, Get, Param, UseGuards } from '@nestjs/common';
import { ShiftsService } from './shifts.service';
import { User } from '../auth/entities/user.entity';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('shifts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ShiftsController {
  constructor(private shiftsService: ShiftsService) {}

  @Post()
  async assign(@Body() body: { userId: string; shiftType: 'mañana' | 'tarde' | 'noche' | 'libre'; date: Date }) {
    return this.shiftsService.assign(body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.shiftsService.remove(id);
  }

  @Get('user/:userId')
  async list(@Param('userId') userId: string) {
    return this.shiftsService.listByUser(userId);
  }
}
