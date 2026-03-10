import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getAllUsers() {
    return await this.userRepository.find({
      order: { lastcheckin: 'DESC' } 
    });
  }

  async checkIn(secret: string) {
    const user = await this.userRepository.findOne({ where: { secret } });
    
    if (!user) {
      throw new NotFoundException('ไม่พบ Secret นี้ในระบบ');
    }

    user.lastcheckin = new Date(); 
    await this.userRepository.save(user);

    return { message: 'เช็คอินคอมพลีท', user }; 
  }
}