import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Role, ROLES_KEY } from './roles.decorator.js';

export interface AuthUser {
  sub: string;
  role?: string;
}

export type AuthRequest = {
  cookies?: Record<string, string | undefined>;
  headers: { authorization?: string };
  user?: AuthUser;
};

function readAccessToken(request: AuthRequest): string | undefined {
  const cookieToken = request.cookies?.access_token;

  if (typeof cookieToken === 'string' && cookieToken.length > 0) {
    return cookieToken;
  }

  const authorization = request.headers.authorization;
  const match = authorization ? /^Bearer\s+(.+)$/i.exec(authorization) : null;

  return match?.[1]?.trim() || undefined;
}

export function assertOwner(
  ownerId: string | null | undefined,
  user: AuthUser,
): void {
  if (user.role === Role.ADMIN) return;
  if (!ownerId || ownerId !== user.sub) {
    throw new ForbiddenException('Недостаточно прав');
  }
}

function getRequest(context: ExecutionContext): AuthRequest {
  if (context.getType<'graphql' | 'http'>() === 'graphql') {
    return GqlExecutionContext.create(context).getContext().req as AuthRequest;
  }

  return context.switchToHttp().getRequest<AuthRequest>();
}

/**
 * Проверяет access-токен на каждом защищённом resolver'е и REST-контроллере.
 * Обновлением токена занимается только Next-proxy; здесь только валидация.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = getRequest(context);
    const token = readAccessToken(request);

    if (!token) {
      throw new UnauthorizedException('Токен не найден');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token);
      request.user = payload;

      if (!requiredRoles) {
        return true;
      }
      const hasRole = requiredRoles.includes(payload.role);
      if (!hasRole) {
        throw new ForbiddenException('Недостаточно прав');
      }

      return true;
    } catch (error) {
      if (error instanceof ForbiddenException) {
        throw error;
      }
      throw new UnauthorizedException('Невалидный токен');
    }
  }
}
