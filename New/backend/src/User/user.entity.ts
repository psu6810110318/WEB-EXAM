
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  display_name: string;

  @Column({ type: 'text', unique: true })
  secret: string;

  @Column({ type: 'timestamp', nullable: true })
  lastcheckin: Date; 
}