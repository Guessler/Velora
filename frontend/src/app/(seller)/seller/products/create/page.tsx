"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImagePlus } from "lucide-react";
import { useMutation } from "@apollo/client/react";
import { CREATE_PRODUCT } from "@/graphql/mutations/product";
import { ImageUploader } from "@/components/ui/image-uploader";

const API_URL = (
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "http://localhost:3101/graphql"
).replace(/\/graphql$/, "");

async function uploadImages(files: File[]): Promise<string[]> {
  const body = new FormData();
  files.forEach((file) => body.append("files", file));

  const response = await fetch(`${API_URL}/storage/upload`, {
    method: "POST",
    body,
    credentials: "include",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !Array.isArray(data?.keys)) {
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : data?.message;

    throw new Error(message ?? "Не удалось загрузить изображения");
  }

  return data.keys as string[];
}

export default function CreatePage() {
  const [images, setImages] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [createProduct, { loading, error }] = useMutation(CREATE_PRODUCT);

  const inputClassName =
    "w-full h-14 px-4 text-base text-gray-900 placeholder:text-gray-400 bg-white border border-gray-300 rounded-xl shadow-sm focus-visible:border-gray-500 focus-visible:ring-2 focus-visible:ring-gray-200";

  const labelClassName = "text-sm font-semibold text-gray-800";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    if (images.length === 0) {
      alert("Добавьте хотя бы одну фотографию товара");
      return;
    }

    setUploadError(null);
    setUploading(true);

    try {
      const imageKeys = await uploadImages(images);

      await createProduct({
        variables: {
          input: {
            title: form.get("title"),
            description: form.get("description"),
            count: Number(form.get("count")),
            price: Number(form.get("price")),
            discount: form.get("discount")
              ? Number(form.get("discount"))
              : null,
            imageKeys,
          },
        },
      });
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Не удалось создать товар",
      );
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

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
        onSubmit={handleSubmit}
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
              name="title"
              type="text"
              placeholder="Например, Футболка Oversize"
              required
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className={labelClassName}>
              Описание товара
            </label>

            <textarea
              id="description"
              name="description"
              placeholder="Расскажите подробнее о товаре..."
              rows={6}
              className="w-full min-h-36 resize-y rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="count" className={labelClassName}>
                Количество товара
              </label>

              <Input
                id="count"
                name="count"
                type="number"
                min="0"
                placeholder="100"
                required
                className={inputClassName}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="price" className={labelClassName}>
                Цена товара, ₽
              </label>

              <Input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="2490"
                required
                className={inputClassName}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="discount" className={labelClassName}>
              Скидка на товар, %
            </label>

            <Input
              id="discount"
              name="discount"
              type="number"
              min="0"
              max="100"
              placeholder="Например, 15"
              className={inputClassName}
            />
          </div>

          {(uploadError || error) && (
            <p className="text-sm text-red-500">
              {uploadError ?? `Не удалось создать товар: ${error?.message}`}
            </p>
          )}

          <div className="pt-3 mt-auto">
            <Button
              type="submit"
              disabled={loading || uploading || images.length === 0}
              className="w-full h-14 text-base font-semibold rounded-xl"
            >
              <ImagePlus className="w-5 h-5 mr-2" />
              {uploading
                ? "Загрузка изображений..."
                : loading
                  ? "Создание товара..."
                  : "Создать товар"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
