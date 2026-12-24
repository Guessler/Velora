
"use client";

import { useState } from "react";
import { GET_PRODUCT } from "@/graphql/queries/get-product";
import type { ProductDto } from "@/types/product.dto";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import {
  ShoppingCart,
  Heart,
  Star,
  Package,
  Truck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Check,
  Wallet,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/helpers/price-formatter";
import {
  getDiscountedPrice,
  normalizeDiscount,
} from "@/helpers/discount";
import { formatDate } from "@/helpers/date-formatter";
import { ProductPageSkeleton } from "@/components/skeletons/ProductPageSkeleton";
import { useBreadcrumbLabel } from "@/components/ui/auto-breadcrumbs";



export default function ProductPage() {
  const { id } = useParams<{ id: string }>();

  const { loading, error, data } = useQuery<{
    product: ProductDto | null;
  }>(GET_PRODUCT, {
    variables: { id },
  });

  useBreadcrumbLabel(data?.product?.title);

  const [activeImage, setActiveImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (loading) {
    return <ProductPageSkeleton />;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="text-lg font-semibold text-red-500">
          Ошибка загрузки товара
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          {error.message}
        </p>
      </div>
    );
  }

  if (!data?.product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <Package className="mx-auto size-12 text-neutral-300" />
        <h1 className="mt-4 text-xl font-bold">
          Товар не найден
        </h1>
        <p className="mt-2 text-neutral-500">
          Возможно, товар был удалён или больше не доступен.
        </p>
      </div>
    );
  }

  const product = data.product;

  const images = [...(product.images ?? [])].sort((a, b) => {
    const positionDiff = (a.position ?? 0) - (b.position ?? 0);
    if (positionDiff !== 0) return positionDiff;
    return a.id.localeCompare(b.id);
  });

  const currentImage = images[activeImage]?.url;
  const discount = normalizeDiscount(product.discount);
  const hasDiscount = discount > 0;
  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const inStock = product.count > 0;

  const changeImage = (direction: number) => {
    setActiveImage((prev) => {
      return (prev + direction + images.length) % images.length;
    });
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-neutral-50 pb-16">
      <div className="mx-auto max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_340px] lg:gap-6">

          <section className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-violet-100 via-neutral-50 to-violet-200/50">

              <div className="absolute -left-16 -top-16 size-56 rounded-full bg-violet-300/30 blur-3xl" />
              <div className="absolute -bottom-16 -right-16 size-56 rounded-full bg-violet-400/20 blur-3xl" />

              <div className="relative flex aspect-square items-center justify-center p-5 sm:p-8">

                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={product.title}
                    className="relative z-10 h-full w-full object-contain drop-shadow-2xl transition-opacity duration-300"
                  />
                ) : (
                  <Package className="size-24 text-violet-300" />
                )}

                {hasDiscount && (
                  <Badge className="absolute left-4 top-4 z-20 rounded-lg bg-red-500 px-3 py-1.5 text-sm font-bold text-white hover:bg-red-500">
                    −{discount}%
                  </Badge>
                )}

                <button
                  type="button"
                  onClick={() => setLiked((prev) => !prev)}
                  aria-label={
                    liked
                      ? "Убрать из избранного"
                      : "Добавить в избранное"
                  }
                  aria-pressed={liked}
                  className="absolute right-4 top-4 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-neutral-100 bg-white/90 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white"
                >
                  <Heart
                    className={`size-5 transition-colors ${
                      liked
                        ? "fill-red-500 text-red-500"
                        : "text-neutral-500"
                    }`}
                  />
                </button>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => changeImage(-1)}
                      aria-label="Предыдущее изображение"
                      className="absolute left-3 top-1/2 z-20 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-100 bg-white/90 shadow-sm backdrop-blur transition hover:bg-white"
                    >
                      <ChevronLeft className="size-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => changeImage(1)}
                      aria-label="Следующее изображение"
                      className="absolute right-3 top-1/2 z-20 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-100 bg-white/90 shadow-sm backdrop-blur transition hover:bg-white"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto px-1 pb-3">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Показать изображение ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-gradient-to-br from-violet-100 to-neutral-50 p-2 transition sm:size-24 ${
                      activeImage === index
                        ? "border-violet-500 ring-2 ring-violet-500/20"
                        : "border-neutral-200 hover:border-violet-300"
                    }`}
                  >
                    <img
                      src={image.url ?? undefined}
                      alt={`${product.title} — фото ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">

            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-violet-100 text-violet-700 hover:bg-violet-100">
                Velora
              </Badge>

              {inStock ? (
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  <Check className="size-3.5" />
                  В наличии
                </span>
              ) : (
                <span className="text-xs font-medium text-red-500">
                  Нет в наличии
                </span>
              )}
            </div>

            <h1 className="mt-4 text-xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-neutral-100 pb-4">

              <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold text-neutral-900">
                  {product.grade}
                </span>
              </div>

              <span className="text-xs text-neutral-400">
                Артикул: {product.id.slice(0, 8)}
              </span>
            </div>

            <div className="mt-5">
              <h2 className="text-sm font-bold text-neutral-900">
                О товаре
              </h2>

              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-neutral-600">
                {product.description || "Описание отсутствует."}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-bold text-neutral-900">
                Характеристики
              </h2>

              <div className="mt-3 divide-y divide-neutral-100">

                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-neutral-500">Артикул</span>
                  <span className="max-w-[60%] truncate font-medium text-neutral-900">
                    {product.id}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-neutral-500">Оценка</span>
                  <span className="font-medium text-neutral-900">
                    {product.grade} / 5
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-neutral-500">Количество</span>
                  <span className="font-medium text-neutral-900">
                    {product.count} шт.
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-neutral-500">Изображений</span>
                  <span className="font-medium text-neutral-900">
                    {images.length}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="text-neutral-500">Скидка</span>
                  <span className="font-medium text-neutral-900">
                    {hasDiscount ? `${discount}%` : "Нет"}
                  </span>
                </div>

              </div>
            </div>
          </section>

          <aside className="min-w-0 lg:sticky lg:top-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">

              <div className="flex items-center gap-2">
                <Wallet className="size-5 text-neutral-500" />
                <span className="text-sm font-medium text-neutral-500">
                  Цена товара
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-neutral-900">
                  {formatPrice(finalPrice)}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-base text-neutral-400 line-through">
                      {formatPrice(product.price)}
                    </span>

                    <Badge className="bg-red-50 text-red-600 hover:bg-red-50">
                      −{discount}%
                    </Badge>
                  </>
                )}
              </div>

              <div className="mt-5 rounded-xl border border-violet-100 bg-violet-50/70 p-3">
                <div className="flex items-center gap-2">
                  <Package className="size-5 text-violet-600" />
                  <span className="text-sm font-semibold text-neutral-900">
                    Наличие товара
                  </span>
                </div>

                <p className="mt-1 text-xs text-neutral-500">
                  {inStock
                    ? `Доступно к заказу: ${product.count} шт.`
                    : "К сожалению, товар закончился"}
                </p>
              </div>

              <div className="mt-5">
                <span className="text-sm font-semibold text-neutral-900">
                  Количество
                </span>

                <div className="mt-2 flex h-11 w-fit items-center overflow-hidden rounded-lg border border-neutral-200">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    aria-label="Уменьшить количество"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-lg text-neutral-600 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    −
                  </button>

                  <span className="min-w-10 text-center text-sm font-bold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    disabled={quantity >= product.count}
                    onClick={() =>
                      setQuantity((prev) =>
                        Math.min(product.count, prev + 1)
                      )
                    }
                    aria-label="Увеличить количество"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-lg text-neutral-600 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button
                disabled={!inStock}
                className="mt-5 h-12 w-full cursor-pointer gap-2 rounded-xl bg-neutral-900 text-sm font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
                onClick={() => {
                  console.log("Добавление товара в корзину:", {
                    productId: product.id,
                    quantity,
                  });
                }}
              >
                <ShoppingCart className="size-5" />
                В корзину
              </Button>

              <Button
                type="button"
                variant="outline"
                className="mt-2 h-11 w-full cursor-pointer gap-2 rounded-xl border-neutral-200"
                onClick={() => setLiked((prev) => !prev)}
              >
                <Heart
                  className={`size-4 ${
                    liked
                      ? "fill-red-500 text-red-500"
                      : "text-neutral-500"
                  }`}
                />
                {liked ? "В избранном" : "В избранное"}
              </Button>

              <div className="mt-6 space-y-4 border-t border-neutral-100 pt-5">

                <div className="flex items-start gap-3">
                  <Truck className="mt-0.5 size-5 shrink-0 text-violet-600" />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      Удобная доставка
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Информация о доставке появится при оформлении заказа.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-violet-600" />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      Безопасная покупка
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Заказ через платформу Velora.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </aside>

        </div>

        <section className="mt-6 overflow-visible rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">

          <div className="flex items-center gap-2">
            <CalendarDays className="size-5 text-violet-600" />
            <h2 className="text-lg font-bold text-neutral-900">
              Информация о товаре
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">ID товара</p>
              <p className="mt-1 break-all text-sm font-semibold text-neutral-900">
                {product.id}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">ID продавца</p>
              <p className="mt-1 break-all text-sm font-semibold text-neutral-900">
                {product.sellerId || "Не указан"}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">Дата создания</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">
                {formatDate(product.createdAt)}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">Последнее обновление</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">
                {formatDate(product.updatedAt)}
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">Цена</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">
                {formatPrice(finalPrice)}
              </p>

              {hasDiscount && (
                <p className="text-xs text-neutral-400 line-through">
                  {formatPrice(product.price)}
                </p>
              )}
            </div>

            <div className="min-w-0 rounded-xl border border-neutral-100 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">Количество фотографий</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">
                {images.length}
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
