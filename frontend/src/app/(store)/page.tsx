"use client"
import CardProduct from "@/components/shadcn-studio/card/card-12";
import CardProductSkeleton from "@/components/skeletons/CardProductSkeleton";
import { CatalogSkeleton } from "@/components/skeletons/CatalogSkeleton";
import { GET_PRODUCTS } from "@/graphql/queries/get-products";
import type { ProductDto } from "@/types/product.dto";
import { useQuery } from "@apollo/client/react";
import { Suspense } from "react";
export default function Home() {
  const { loading, error, data } = useQuery<{ products: ProductDto[] }>(
    GET_PRODUCTS
  );

  if (loading) return <CatalogSkeleton />;
  if (error) return <p>Error : {error.message}</p>;
  if (!data) return null;
  return (
    <div className="px-10 xl:px-0 flex flex-col">
      <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-5 gap-4 py-6 mx-auto w-full max-w-screen-2xl">
        <Suspense
          fallback={Array.from({ length: 100 }).map((_, index) => (
            <CardProductSkeleton key={index} />
          ))}
        >
        {data.products.map((product: ProductDto) => (
          <CardProduct key={product.id} data={product} />
        ))}
        </Suspense>
      </div>
    </div>
  );
}
