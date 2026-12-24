import { ConflictException, ForbiddenException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { Role } from '../auth/roles.decorator.js';
import type { AuthUser } from '../auth/role.guard.js';
import { SellerApplicationService } from './seller-application.service.js';
import type { SellerApplication } from './entities/seller-application.entity.js';
import { SellerApplicationStatus } from './enums/seller-application-status.enum.js';
import { SellerType } from './enums/seller-type.enum.js';

const customer: AuthUser = { sub: 'user-1', role: Role.CUSTOMER };

const authServiceClient = {
  setUserRole: vi.fn().mockResolvedValue(undefined),
};

const input = {
  sellerType: SellerType.SOLE_PROPRIETOR,
  fullName: 'Иванов Иван Иванович',
  country: 'Россия',
  inn: '123456789012',
  ogrnip: '123456789012345',
  ogrn: '',
  legalName: '',
  storeName: 'Urban Wear',
  description: 'Магазин качественной одежды и аксессуаров для всей семьи.',
  category: 'clothing',
  phone: '+7 (999) 000-00-00',
  email: 'seller@example.com',
  consent: true,
};

function createService() {
  const applications = {
    findOne: vi.fn(),
    find: vi.fn(),
    create: vi.fn((value: Partial<SellerApplication>) => value),
    save: vi.fn((value: Partial<SellerApplication>) => ({
      id: 'application-1',
      ...value,
    })),
  };

  const service = new SellerApplicationService(
    applications as unknown as Repository<SellerApplication>,
    authServiceClient as never,
  );

  return { service, applications };
}

describe('SellerApplicationService', () => {
  it('создаёт заявку от имени текущего пользователя', async () => {
    const { service, applications } = createService();

    applications.findOne.mockResolvedValue(null);

    const application = await service.create(input, customer);

    expect(applications.create).toHaveBeenCalledWith(
      expect.objectContaining({
        applicantId: customer.sub,
        ogrnip: input.ogrnip,
        ogrn: null,
        legalName: null,
        status: SellerApplicationStatus.PENDING,
      }),
    );
    expect(application.id).toBe('application-1');
  });

  it('не создаёт вторую заявку, пока предыдущая на рассмотрении', async () => {
    const { service, applications } = createService();

    applications.findOne.mockResolvedValue({ id: 'existing' });

    await expect(service.create(input, customer)).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('не принимает заявку от действующего продавца', async () => {
    const { service } = createService();

    await expect(
      service.create(input, { sub: 'user-1', role: Role.SELLER }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('не отдаёт чужую заявку', async () => {
    const { service, applications } = createService();

    applications.findOne.mockResolvedValue({
      id: 'application-1',
      applicantId: 'another-user',
    });

    await expect(
      service.findOne('application-1', customer),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('назначает роль продавца при одобрении заявки', async () => {
    const { service, applications } = createService();

    applications.findOne.mockResolvedValue({
      id: 'application-1',
      applicantId: customer.sub,
      status: SellerApplicationStatus.PENDING,
    });

    await service.updateStatus('application-1', {
      status: SellerApplicationStatus.APPROVED,
    });

    expect(authServiceClient.setUserRole).toHaveBeenCalledWith(
      customer.sub,
      'SELLER',
    );
    expect(applications.save).toHaveBeenCalledWith(
      expect.objectContaining({ status: SellerApplicationStatus.APPROVED }),
    );
  });

  it('не меняет роль повторно при том же статусе', async () => {
    const { service, applications } = createService();

    applications.findOne.mockResolvedValue({
      id: 'application-1',
      applicantId: customer.sub,
      status: SellerApplicationStatus.APPROVED,
    });
    authServiceClient.setUserRole.mockClear();

    await service.updateStatus('application-1', {
      status: SellerApplicationStatus.APPROVED,
    });

    expect(authServiceClient.setUserRole).not.toHaveBeenCalled();
    expect(applications.save).not.toHaveBeenCalled();
  });
});
