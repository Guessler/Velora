"use client";

import { useState } from "react";
import { useForm, type DefaultValues } from "react-hook-form";
import { useMutation, useQuery } from "@apollo/client/react";
import { CREATE_PRODUCT } from "@/graphql/mutations/product";
import { GET_BRANDS } from "@/graphql/queries/get-brands";
import { GET_CATEGORIES } from "@/graphql/queries/get-categories";
import { uploadProductImages } from "@/lib/upload-product-images";
import { productToasts } from "@/components/toasts";

export interface CreateProductFormValues {
  title: string;
  description: string;
  count: number;
  price: number;
  discount: number | null;
  brandId: string;
  categoryId: string;
}

interface BrandOption {
  id: string;
  name: string;
}

interface CategoryOption {
  id: string;
  name: string;
}

interface BrandsQueryData {
  Brands: BrandOption[];
}

interface CategoriesQueryData {
  Categories: CategoryOption[];
}

const defaultValues: DefaultValues<CreateProductFormValues> = {
  title: "",
  description: "",
  discount: null,
  brandId: "",
  categoryId: "",
};

export function useCreateProductForm() {
  const [images, setImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateProductFormValues>({
    defaultValues,
    mode: "onBlur",
  });

  const {
    data: brandsData,
    loading: brandsLoading,
    error: brandsError,
  } = useQuery<BrandsQueryData>(GET_BRANDS);

  const {
    data: categoriesData,
    loading: categoriesLoading,
    error: categoriesError,
  } = useQuery<CategoriesQueryData>(GET_CATEGORIES);

  const [createProduct] = useMutation(CREATE_PRODUCT);

  const onSubmit = handleSubmit(async (values) => {
    if (images.length === 0) {
      productToasts.imageRequired();
      return;
    }

    setUploading(true);

    try {
      const imageKeys = await uploadProductImages(images);

      await createProduct({
        variables: {
          input: {
            title: values.title.trim(),
            description: values.description.trim(),
            count: values.count,
            price: values.price,
            discount: values.discount,
            brandId: values.brandId,
            categoryId: values.categoryId,
            imageKeys,
          },
        },
      });

      productToasts.created(values.title.trim());
      reset(defaultValues);
      setImages([]);
    } catch (error) {
      productToasts.createFailed(error);
    } finally {
      setUploading(false);
    }
  });

  return {
    register,
    watch,
    errors,
    onSubmit,
    images,
    setImages,
    isSubmitting,
    isUploading: uploading,
    brands: brandsData?.Brands ?? [],
    categories: categoriesData?.Categories ?? [],
    optionsLoading: brandsLoading || categoriesLoading,
    optionsError: brandsError ?? categoriesError ?? null,
  };
}
