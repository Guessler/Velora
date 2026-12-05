import {
  BadRequestException,
  Controller,
  Post,
  Req,
  UnauthorizedException,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FilesInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import { S3Service, type UploadedFile } from './s3.service.js';

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/webp']);

type AuthRequest = Request & {
  cookies?: Record<string, string | undefined>;
};

@Controller('storage')
export class UploadController {
  constructor(
    private readonly jwtService: JwtService,
    private readonly s3Service: S3Service,
  ) {}

  @Post('upload')
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      limits: { fileSize: MAX_FILE_SIZE, files: 10 },
      fileFilter: (_req, file, callback) => {
        if (!ALLOWED_MIME.has(file.mimetype)) {
          callback(
            new BadRequestException(
              `Неподдерживаемый формат: ${file.mimetype}`,
            ),
            false,
          );
          return;
        }
        callback(null, true);
      },
    }),
  )
  async upload(
    @UploadedFiles() files: UploadedFile[] | undefined,
    @Req() req: AuthRequest,
  ) {
    const token =
      req.cookies?.access_token ??
      /^Bearer\s+(.+)$/i.exec(req.headers.authorization ?? '')?.[1];

    if (!token) {
      throw new UnauthorizedException('Токен не найден');
    }

    try {
      await this.jwtService.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Невалидный токен');
    }

    if (!files?.length) {
      throw new BadRequestException('Файлы не переданы');
    }

    const keys = await Promise.all(
      files.map((file) => this.s3Service.uploadFile(file, 'products')),
    );

    return { keys };
  }
}
