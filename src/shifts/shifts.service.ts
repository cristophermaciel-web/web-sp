import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Shift, User } from '../auth/entities/user.entity';

@Injectable()
export class ShiftsService {
  constructor(
    @InjectRepository(Shift) private shiftRepo: Repository<Shift>,
    @InjectRepository(User) private userRepo: Repository<User>
  ) {}

  async assign(shiftData: { userId: string; shiftType: any; date: Date | string }) {
    const { userId, shiftType, date } = shiftData;
    const user = await this.userRepo.findOneById(userId);
    if (!user) throw new Error('User not found');

    const existing = await this.shiftRepo.find({ where: { userId, isActive: true } });
    // Validate 2-2-2-1 rule per user
    const counts = { mañana: 0, tarde: 0, noche: 0, libre: 0 };
    existing.forEach(s => counts[s.shiftType]++);
    if ((shiftType === 'mañana' && counts.mañana >= 2)
     || (shiftType === 'tarde' && counts.tarde >= 2)
     || (shiftType === 'noche' && counts.noche >= 2)
     || (shiftType === 'libre' && counts.libre >= 1)) {
      throw new Error('Shift limit reached for this type on this user');
    }

    // Date validation for 'libre' (must be a future day when others not scheduled)
    if (shiftType === 'libre') {
      const dStr = typeof date === 'string' ? date : date.toISOString().split('T')[0];
      // if on same day exists active shift, reject libre
      const dayConflicts = existing.filter(s => s.isActive && s.date === dStr && s.shiftType !== 'libre');
      if (dayConflicts.length > 0) {
        throw new Error('Cannot mark as libre when other shifts exist on that day');
      }
    }

    const shift = new Shift();
    shift.user = user;
    shift.shiftType = shiftType;
    shift.date = typeof date === 'string' ? date : date.toISOString().split('T')[0];
    shift.isActive = true;
    return this.shiftRepo.save(shift);
  }

  async remove(id: string) {
    await this.shiftRepo.softDelete(id);
  }

  async listByUser(userId: string): Promise<Shift[]> {
    return this.shiftRepo.find({ where: { userId, isActive: true } });
  }
}
