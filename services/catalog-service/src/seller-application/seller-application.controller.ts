import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { RolesGuard, type AuthRequest, type AuthUser } from '../auth/role.guard.js';
import { Role, Roles } from '../auth/roles.decorator.js';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto.js';
import { UpdateSellerApplicationStatusDto } from './dto/update-seller-application-status.dto.js';
import { SellerApplicationService } from './seller-application.service.js';

type AuthenticatedRequest = AuthRequest & { user: AuthUser };

@Controller('seller')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SellerApplicationController {
  constructor(
    private readonly sellerApplicationService: SellerApplicationService,
  ) {}

  @Post('request')
  @UseGuards(RolesGuard)
  create(
    @Body() input: CreateSellerApplicationDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.sellerApplicationService.create(input, req.user);
  }

  @Get('request/mine')
  @UseGuards(RolesGuard)
  findMine(@Req() req: AuthenticatedRequest) {
    return this.sellerApplicationService.findMine(req.user);
  }

  @Get('request')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  findAll() {
    return this.sellerApplicationService.findAll();
  }

  @Get('request/:id')
  @UseGuards(RolesGuard)
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.sellerApplicationService.findOne(id, req.user);
  }

  @Patch('request/:id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() input: UpdateSellerApplicationStatusDto,
  ) {
    return this.sellerApplicationService.updateStatus(id, input);
  }
}
