export interface ProductImageDto {
  id: string;
  key: string;
  position: number;
  url?: string | null;
}

export interface ProductDto {
  id: string;
  title: string;
  titleEn?: string | null;
  description: string;
  count: number;
  price: number;
  grade: number;
  discount?: number | null;
  images?: ProductImageDto[];
  sellerId: string;
  createdAt: Date;
  updatedAt: Date;
}
