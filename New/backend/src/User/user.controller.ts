import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('api/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('list')
  getUsers() {
    return this.userService.getAllUsers();
  }

  @Post('checkin')
  checkInUser(@Body('secret') secret: string) {
    return this.userService.checkIn(secret);
  }
}
