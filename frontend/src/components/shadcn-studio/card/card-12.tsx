
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Heart from "@/assets/svg/heart";
import { ShoppingCart, Star, Wallet } from "lucide-react";
import { ProductDto } from "@/types/product.dto";
import { formatPrice } from "@/helpers/price-formatter";
import {
  getDiscountedPrice,
  normalizeDiscount,
} from "@/helpers/discount";
import Link from "next/link";

const CardProduct = ({ data }: { data: ProductDto }) => {
  const [liked, setLiked] = useState(false);

  const discount = normalizeDiscount(data.discount);
  const hasDiscount = discount > 0;
  const finalPrice = getDiscountedPrice(data.price, data.discount);
  const coverImage = [...(data.images ?? [])].sort((a, b) => {
    const positionDiff = (a.position ?? 0) - (b.position ?? 0);
    if (positionDiff !== 0) return positionDiff;
    return a.id.localeCompare(b.id);
  })[0];

  const handleLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked((prev) => !prev);
  };

  return (
    <div className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-200/60 sm:rounded-2xl">

      <div className="relative aspect-square shrink-0 overflow-hidden bg-gradient-to-br from-violet-100 via-neutral-50 to-violet-200/40 sm:aspect-[4/3]">

        <div className="absolute -left-10 -top-10 size-24 rounded-full bg-violet-300/30 blur-2xl sm:size-32" />
        <div className="absolute -bottom-10 -right-10 size-24 rounded-full bg-violet-400/20 blur-2xl sm:size-32" />

        {hasDiscount && (
          <Badge className="absolute left-2 top-2 z-10 rounded-md bg-red-500 px-2 py-1 text-[10px] font-bold text-white hover:bg-red-500 sm:left-2.5 sm:top-2.5 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-base">
            −{discount}%
          </Badge>
        )}

        <Link
          href={`/product/${data.id}`}
          className="absolute inset-0 z-0 flex items-center justify-center p-3 sm:p-5"
        >
          {coverImage?.url ? (
            <img
              src={coverImage.url}
              alt={data.title}
              loading="lazy"
              className="h-full w-full object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <span className="text-sm text-neutral-400">
              Нет изображения
            </span>
          )}
        </Link>

        {/* Like button */}
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label={liked ? "Убрать из избранного" : "Добавить в избранное"}
          aria-pressed={liked}
          onClick={handleLike}
          className="absolute right-2 top-2 z-10 size-8 cursor-pointer rounded-full bg-white/80 backdrop-blur-md transition-colors hover:bg-white sm:right-2.5 sm:top-2.5 sm:size-10"
        >
          <Heart
            className={
              liked
                ? "size-4 fill-red-500 stroke-red-500 sm:size-[18px]"
                : "size-4 stroke-neutral-500 sm:size-[18px]"
            }
          />
        </Button>
      </div>

      <Card className="flex flex-1 flex-col gap-0 rounded-none border-0 pt-0 shadow-none ring-0">

        <Link
          href={`/product/${data.id}`}
          className="flex flex-1 flex-col"
        >
          <CardHeader className="flex-1 space-y-2 p-2.5 pb-2 sm:space-y-2.5 sm:p-4 sm:pb-3">

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <div className="flex shrink-0 items-center gap-1 rounded-md bg-amber-50 px-2 py-1 sm:gap-1.5 sm:px-2.5 sm:py-1.5">
                <Star className="size-3.5 fill-amber-400 stroke-amber-400 sm:size-[18px]" />

                <span className="text-xs font-bold text-neutral-900 sm:text-base">
                  {data.grade}
                </span>
              </div>

              <span className="truncate text-xs text-neutral-500 sm:text-base">
                128 отзывов
              </span>
            </div>

            <CardTitle className="line-clamp-2 text-sm font-semibold leading-snug text-neutral-900 sm:text-lg">
              {data.title}
            </CardTitle>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
              <Wallet className="size-4 shrink-0 text-neutral-500 sm:size-5" />

              <span className="text-base font-bold tracking-tight text-neutral-900 sm:text-2xl">
                {formatPrice(finalPrice)}
              </span>

              {hasDiscount && (
                <span className="text-xs text-neutral-400 line-through sm:text-base">
                  {formatPrice(data.price)}
                </span>
              )}
            </div>
          </CardHeader>
        </Link>

        <CardFooter className="p-2.5 pt-1.5 sm:p-4 sm:pt-2">
          <Button
            type="button"
            className="h-9 w-full cursor-pointer gap-1.5 rounded-lg bg-neutral-900 px-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 sm:h-12 sm:gap-2 sm:rounded-xl sm:text-base"
            onClick={() => {
              // TODO: Добавить товар в корзину
            }}
          >
            <ShoppingCart className="size-4 shrink-0 sm:size-5" />
            В корзину
          </Button>
        </CardFooter>

      </Card>
    </div>
  );
};

export default CardProduct;
