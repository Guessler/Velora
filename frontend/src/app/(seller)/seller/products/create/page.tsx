"use client";

import { ImagePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ui/image-uploader";
import { useCreateProductForm } from "@/hooks/use-create-product-form";
import { formatPrice } from "@/helpers/price-formatter";
import {
  getDiscountAmount,
  getDiscountedPrice,
  normalizeDiscount,
} from "@/helpers/discount";

export default function CreatePage() {
  const {
    register,
    watch,
    errors,
    onSubmit,
    images,
    setImages,
    isSubmitting,
    isUploading,
    brands,
    categories,
    optionsLoading,
    optionsError,
  } = useCreateProductForm();

  const price = Number(watch("price")) || 0;
  const discount = normalizeDiscount(watch("discount"));
  const finalPrice = getDiscountedPrice(price, discount);
  const discountAmount = getDiscountAmount(price, discount);

  const inputClassName =
    "w-full h-14 px-4 text-base text-gray-900 placeholder:text-gray-400 bg-white border border-gray-300 rounded-xl shadow-sm focus-visible:border-gray-500 focus-visible:ring-2 focus-visible:ring-gray-200";

  const selectClassName =
    "w-full h-14 px-4 text-base text-gray-900 bg-white border border-gray-300 rounded-xl shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400";

  const labelClassName = "text-sm font-semibold text-gray-800";

  const fieldError = (message?: string) =>
    message ? <p className="text-sm text-red-500">{message}</p> : null;

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 sm:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          Создание товара
        </h1>

        <p className="text-gray-500 mt-2">
          Заполните информацию, чтобы добавить товар в каталог
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 rounded-3xl border border-gray-200 bg-white p-5 sm:p-8 lg:p-10 shadow-sm"
      >
        <div className="flex flex-col gap-3">
          <ImageUploader
            multiple
            value={images}
            onChange={setImages}
            maxFiles={10}
            label="Фотографии товара"
            description="PNG, JPG или WEBP"
            minHeight="min-h-[480px]"
          />

          <p className="text-xs text-gray-400">
            Рекомендуется использовать качественные изображения товара. Первое
            изображение будет главным.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <label htmlFor="title" className={labelClassName}>
              Название товара
            </label>

            <Input
              id="title"
              type="text"
              placeholder="Например, Футболка Oversize"
              className={inputClassName}
              {...register("title", {
                required: "Укажите название товара",
              })}
            />

            {fieldError(errors.title?.message)}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className={labelClassName}>
              Описание товара
            </label>

            <textarea
              id="description"
              placeholder="Расскажите подробнее о товаре..."
              rows={6}
              className="w-full min-h-36 resize-y rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
              {...register("description", {
                required: "Добавьте описание товара",
              })}
            />

            {fieldError(errors.description?.message)}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="brandId" className={labelClassName}>
                Бренд
              </label>

              <select
                id="brandId"
                className={selectClassName}
                disabled={optionsLoading}
                {...register("brandId", {
                  required: "Выберите бренд",
                })}
              >
                <option value="">
                  {optionsLoading ? "Загрузка брендов..." : "Выберите бренд"}
                </option>

                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>

              {fieldError(errors.brandId?.message)}
            </div>

            <div className="space-y-2">
              <label htmlFor="categoryId" className={labelClassName}>
                Категория
              </label>

              <select
                id="categoryId"
                className={selectClassName}
                disabled={optionsLoading}
                {...register("categoryId", {
                  required: "Выберите категорию",
                })}
              >
                <option value="">
                  {optionsLoading
                    ? "Загрузка категорий..."
                    : "Выберите категорию"}
                </option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              {fieldError(errors.categoryId?.message)}
            </div>
          </div>

          {optionsError && (
            <p className="text-sm text-red-500">
              Не удалось загрузить бренды или категории: {optionsError.message}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="count" className={labelClassName}>
                Количество товара
              </label>

              <Input
                id="count"
                type="number"
                min="0"
                placeholder="100"
                className={inputClassName}
                {...register("count", {
                  valueAsNumber: true,
                  required: "Укажите количество товара",
                  min: {
                    value: 0,
                    message: "Количество не может быть отрицательным",
                  },
                })}
              />

              {fieldError(errors.count?.message)}
            </div>

            <div className="space-y-2">
              <label htmlFor="price" className={labelClassName}>
                Цена товара без скидки, ₽
              </label>

              <Input
                id="price"
                type="number"
                min="0"
                step="1"
                placeholder="2490"
                className={inputClassName}
                {...register("price", {
                  valueAsNumber: true,
                  required: "Укажите цену товара",
                  min: {
                    value: 0,
                    message: "Цена не может быть отрицательной",
                  },
                })}
              />

              {fieldError(errors.price?.message)}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="discount" className={labelClassName}>
              Скидка на товар, %
            </label>

            <Input
              id="discount"
              type="number"
              min="0"
              max="100"
              placeholder="Например, 15"
              className={inputClassName}
              {...register("discount", {
                setValueAs: (value) =>
                  value === "" || value == null ? null : Number(value),
                min: {
                  value: 0,
                  message: "Скидка не может быть отрицательной",
                },
                max: {
                  value: 100,
                  message: "Скидка не может быть больше 100%",
                },
              })}
            />

            {fieldError(errors.discount?.message)}
          </div>

          {price > 0 && (
            <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-neutral-600">
                  Цена со скидкой
                </span>

                <span className="text-xl font-extrabold tracking-tight text-neutral-900">
                  {formatPrice(finalPrice)}
                </span>
              </div>

              {discountAmount > 0 && (
                <p className="mt-1 text-xs text-neutral-500">
                  Старая цена {formatPrice(price)} · скидка {discount}% (
                  {formatPrice(discountAmount)})
                </p>
              )}
            </div>
          )}

          <div className="pt-3 mt-auto">
            <Button
              type="submit"
              disabled={isSubmitting || optionsLoading}
              className="w-full h-14 text-base font-semibold rounded-xl"
            >
              <ImagePlus className="w-5 h-5 mr-2" />
              {isUploading
                ? "Загрузка изображений..."
                : isSubmitting
                  ? "Создание товара..."
                  : "Создать товар"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
