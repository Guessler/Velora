import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { SkipThrottle } from '@nestjs/throttler';
import { User } from './entities/user.entity.js';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Сессия проверяется на каждой навигации, поэтому общий лимит
  // (10 запросов/мин на IP) здесь только ломает интерфейс.
  @SkipThrottle()
  @Can.Anyone()
  @Get('me')
  getMe(@CurrentUser() user: User) {
    return this.userService.getMe(user.id);
  }
}
