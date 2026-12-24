import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { SellerType } from '../enums/seller-type.enum.js';
import { SellerApplicationStatus } from '../enums/seller-application-status.enum.js';

@Entity('seller_application')
export class SellerApplication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'applicant_id', type: 'uuid' })
  applicantId: string;

  @Column({ name: 'seller_type', type: 'enum', enum: SellerType })
  sellerType: SellerType;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column()
  country: string;

  @Column()
  inn: string;

  @Column({ type: 'varchar', nullable: true })
  ogrnip: string | null;

  @Column({ type: 'varchar', nullable: true })
  ogrn: string | null;

  @Column({ name: 'legal_name', type: 'varchar', nullable: true })
  legalName: string | null;

  @Column({ name: 'store_name' })
  storeName: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  category: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @Index()
  @Column({
    type: 'enum',
    enum: SellerApplicationStatus,
    default: SellerApplicationStatus.PENDING,
  })
  status: SellerApplicationStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
