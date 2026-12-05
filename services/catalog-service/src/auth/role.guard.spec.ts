import type { ExecutionContext } from '@nestjs/common';
import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';
import type { JwtService } from '@nestjs/jwt';
import type { AuthRequest } from './role.guard.js';
import { RolesGuard } from './role.guard.js';

function createContext(req: AuthRequest): ExecutionContext {
  return {
    getType: () => 'graphql',
    getHandler: () => ({}),
    getClass: () => ({}),
    getArgs: () => [undefined, undefined, { req }, undefined],
  } as unknown as ExecutionContext;
}

function createRequest(overrides: Partial<AuthRequest> = {}): AuthRequest {
  return {
    cookies: {},
    headers: {},
    ...overrides,
  };
}

describe('RolesGuard', () => {
  let jwtService: { verifyAsync: ReturnType<typeof vi.fn> };
  let reflector: { getAllAndOverride: ReturnType<typeof vi.fn> };
  let guard: RolesGuard;

  beforeEach(() => {
    jwtService = { verifyAsync: vi.fn() };
    reflector = { getAllAndOverride: vi.fn().mockReturnValue(undefined) };

    guard = new RolesGuard(
      jwtService as unknown as JwtService,
      reflector as unknown as Reflector,
    );
  });

  it('пропускает валидный токен и заполняет req.user', async () => {
    const req = createRequest({ cookies: { access_token: 'valid' } });

    jwtService.verifyAsync.mockResolvedValue({
      sub: 'user-1',
      role: 'SELLER',
    });

    await expect(guard.canActivate(createContext(req))).resolves.toBe(true);
    expect(req.user).toEqual({ sub: 'user-1', role: 'SELLER' });
  });

  it('возвращает 401 без токена', async () => {
    const req = createRequest();

    await expect(guard.canActivate(createContext(req))).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('возвращает 401 для невалидного или истёкшего токена', async () => {
    const req = createRequest({ cookies: { access_token: 'expired' } });

    jwtService.verifyAsync.mockRejectedValue(new Error('jwt expired'));

    await expect(guard.canActivate(createContext(req))).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('не подменяет 403 на 401 при нехватке роли', async () => {
    const req = createRequest({ cookies: { access_token: 'valid' } });

    reflector.getAllAndOverride.mockReturnValue(['ADMIN']);
    jwtService.verifyAsync.mockResolvedValue({
      sub: 'user-1',
      role: 'CUSTOMER',
    });

    await expect(guard.canActivate(createContext(req))).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });
});
