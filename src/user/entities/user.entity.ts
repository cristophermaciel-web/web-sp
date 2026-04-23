import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, Index } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Index({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'enum', enum: ['admin', 'supervisor', 'operator', 'administrative'] })
  role: 'admin' | 'supervisor' | 'operator' | 'administrative';

  @Column({ type: 'timestamp', default: () => `CURRENT_TIMESTAMP` })}
  createdAt: Date;

  @BeforeInsert()
  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }

  async comparePassword(plainPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, this.password);
  }
}