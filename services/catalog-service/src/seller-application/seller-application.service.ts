import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthServiceClient } from '../auth/auth-service.client.js';
import { Role } from '../auth/roles.decorator.js';
import type { AuthUser } from '../auth/role.guard.js';
import { UserRole } from '../auth/user-role.enum.js';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto.js';
import { UpdateSellerApplicationStatusDto } from './dto/update-seller-application-status.dto.js';
import { SellerApplication } from './entities/seller-application.entity.js';
import { SellerApplicationStatus } from './enums/seller-application-status.enum.js';
import { SellerType } from './enums/seller-type.enum.js';

const emptyToNull = (value?: string | null): string | null => {
  const trimmed = value?.trim();

  return trimmed ? trimmed : null;
};

@Injectable()
export class SellerApplicationService {
  constructor(
    @InjectRepository(SellerApplication)
    private readonly applications: Repository<SellerApplication>,
    private readonly authServiceClient: AuthServiceClient,
  ) {}

  async create(input: CreateSellerApplicationDto, user: AuthUser) {
    if (user.role === Role.SELLER || user.role === Role.ADMIN) {
      throw new ConflictException('Вы уже являетесь продавцом');
    }

    const pending = await this.applications.findOne({
      where: {
        applicantId: user.sub,
        status: SellerApplicationStatus.PENDING,
      },
    });

    if (pending) {
      throw new ConflictException(
        'Заявка уже отправлена и находится на рассмотрении',
      );
    }

    const isSoleProprietor = input.sellerType === SellerType.SOLE_PROPRIETOR;
    const isLegalEntity = input.sellerType === SellerType.LEGAL_ENTITY;

    return this.applications.save(
      this.applications.create({
        applicantId: user.sub,
        sellerType: input.sellerType,
        fullName: input.fullName,
        country: input.country,
        inn: input.inn,
        ogrnip: isSoleProprietor ? emptyToNull(input.ogrnip) : null,
        ogrn: isLegalEntity ? emptyToNull(input.ogrn) : null,
        legalName: isLegalEntity ? emptyToNull(input.legalName) : null,
        storeName: input.storeName,
        description: input.description,
        category: input.category,
        phone: input.phone,
        email: input.email,
        status: SellerApplicationStatus.PENDING,
      }),
    );
  }

  async findMine(user: AuthUser) {
    return this.applications.findOne({
      where: { applicantId: user.sub },
      order: { createdAt: 'DESC' },
    });
  }

  async findAll() {
    return this.applications.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, user: AuthUser) {
    const application = await this.findById(id);

    if (user.role !== Role.ADMIN && application.applicantId !== user.sub) {
      throw new ForbiddenException('Недостаточно прав');
    }

    return application;
  }

  async updateStatus(id: string, input: UpdateSellerApplicationStatusDto) {
    const application = await this.findById(id);

    if (application.status === input.status) {
      return application;
    }

    if (input.status === SellerApplicationStatus.APPROVED) {
      await this.authServiceClient.setUserRole(
        application.applicantId,
        UserRole.SELLER,
      );
    }

    application.status = input.status;

    return this.applications.save(application);
  }

  private async findById(id: string) {
    const application = await this.applications.findOne({
      where: { id },
    });

    if (!application) {
      throw new NotFoundException(`Заявка ${id} не найдена`);
    }

    return application;
  }
}
