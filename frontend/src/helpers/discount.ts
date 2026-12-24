export function normalizeDiscount(discount?: number | null): number {
  const value = Number(discount);

  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(100, Math.max(0, value));
}

export function getDiscountAmount(
  price: number,
  discount?: number | null,
): number {
  const percent = normalizeDiscount(discount);

  if (percent <= 0 || !Number.isFinite(price)) {
    return 0;
  }

  return Math.round((price * percent) / 100);
}

export function getDiscountedPrice(
  price: number,
  discount?: number | null,
): number {
  if (!Number.isFinite(price)) {
    return 0;
  }

  return Math.max(0, price - getDiscountAmount(price, discount));
}
