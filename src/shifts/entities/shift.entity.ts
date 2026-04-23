import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity({ name: 'shifts' })
export class Shift {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: "enum", enum: ['mañana', 'tarde', 'noche', 'libre'] })
  shiftType: 'mañana' | 'tarde' | 'noche' | 'libre';

  @Column({ type: 'date' })
  date: string; // YYYY-MM-DD

  @Column({ default: true })
  isActive: boolean;
}
