import { Transform } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsIn,
  IsString,
  Length,
  Matches,
  ValidateIf,
} from 'class-validator';
import { SellerType } from '../enums/seller-type.enum.js';

export const SELLER_CATEGORIES = [
  'clothing',
  'shoes',
  'accessories',
  'electronics',
  'home',
  'beauty',
  'other',
] as const;

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateSellerApplicationDto {
  @IsEnum(SellerType)
  sellerType: SellerType;

  @Transform(trim)
  @IsString()
  @Length(2, 200, { message: 'Укажите ФИО' })
  fullName: string;

  @Transform(trim)
  @IsString()
  @Length(2, 100, { message: 'Укажите страну регистрации' })
  country: string;

  @Transform(trim)
  @IsString()
  @Matches(/^\d{10}(\d{2})?$/, { message: 'ИНН должен содержать 10 или 12 цифр' })
  inn: string;

  @Transform(trim)
  @ValidateIf((dto: CreateSellerApplicationDto) => dto.sellerType === SellerType.SOLE_PROPRIETOR)
  @IsString({ message: 'Укажите ОГРНИП' })
  @Matches(/^\d{15}$/, { message: 'ОГРНИП должен содержать 15 цифр' })
  ogrnip: string;

  @Transform(trim)
  @ValidateIf((dto: CreateSellerApplicationDto) => dto.sellerType === SellerType.LEGAL_ENTITY)
  @IsString({ message: 'Укажите ОГРН' })
  @Matches(/^\d{13}$/, { message: 'ОГРН должен содержать 13 цифр' })
  ogrn: string;

  @Transform(trim)
  @ValidateIf((dto: CreateSellerApplicationDto) => dto.sellerType === SellerType.LEGAL_ENTITY)
  @IsString({ message: 'Укажите полное наименование организации' })
  @Length(2, 200)
  legalName: string;

  @Transform(trim)
  @IsString()
  @Length(2, 120, { message: 'Укажите название магазина' })
  storeName: string;

  @Transform(trim)
  @IsString()
  @Length(30, 1000, { message: 'Описание должно содержать от 30 до 1000 символов' })
  description: string;

  @IsIn(SELLER_CATEGORIES)
  category: string;

  @Transform(trim)
  @IsString()
  @Matches(/^\+?[\d\s()-]{10,20}$/, { message: 'Укажите корректный номер телефона' })
  phone: string;

  @Transform(trim)
  @IsEmail({}, { message: 'Укажите корректный email' })
  email: string;

  @IsBoolean()
  @Equals(true, { message: 'Необходимо согласие на обработку данных' })
  consent: boolean;
}
