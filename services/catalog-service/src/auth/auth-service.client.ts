import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { UserRole } from './user-role.enum.js';

@Injectable()
export class AuthServiceClient {
  private readonly authServiceUrl =
    process.env.AUTH_SERVICE_URL ?? 'http://localhost:3100';
  private readonly serviceToken = process.env.INTERNAL_SERVICE_TOKEN;

  async setUserRole(userId: string, role: UserRole): Promise<void> {
    if (!this.serviceToken) {
      throw new Error('INTERNAL_SERVICE_TOKEN is not set');
    }

    let response: Response;

    try {
      response = await fetch(`${this.authServiceUrl}/internal/users/${userId}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-service-token': this.serviceToken,
        },
        body: JSON.stringify({ role }),
      });
    } catch {
      throw new ServiceUnavailableException('Auth service is unavailable');
    }

    if (!response.ok) {
      throw new ServiceUnavailableException(
        `Auth service rejected role update (${response.status})`,
      );
    }
  }
}
