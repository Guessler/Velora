import {
  Body,
  Controller,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { IsEnum } from 'class-validator';
import { Can } from '@nestjs/authorization';
import { Public } from '@nestjs/authentication';
import { UserRole } from '../user/enums/user-role.enum.js';
import { InternalService } from './internal.service.js';

class SetRoleDto {
  @IsEnum(UserRole)
  role: UserRole;
}

class ServiceTokenGuard {
  canActivate(context: {
    switchToHttp: () => {
      getRequest: () => { headers: Record<string, string | string[] | undefined> };
    };
  }): boolean {
    const header = context
      .switchToHttp()
      .getRequest().headers['x-service-token'];
    const token = Array.isArray(header) ? header[0] : header;
    const expected = process.env.INTERNAL_SERVICE_TOKEN;

    if (!expected) {
      throw new Error('INTERNAL_SERVICE_TOKEN is not set');
    }

    if (token !== expected) {
      throw new UnauthorizedException('Invalid service token');
    }

    return true;
  }
}

@Controller('internal')
@UseGuards(ServiceTokenGuard)
@Can.Anyone()
export class InternalController {
  constructor(private readonly internalService: InternalService) {}

  // Межсервисный вызов: @Public() снимает требование пользовательского JWT,
  // а @Can.Anyone() разрешает запрос политике авторизации. Доступ проверяет
  // отдельный service-token в заголовке x-service-token.
  @Public()
  @Patch('users/:id/role')
  @HttpCode(200)
  async setRole(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: SetRoleDto,
  ) {
    await this.internalService.setUserRole(id, body.role);

    return { id, role: body.role };
  }
}
