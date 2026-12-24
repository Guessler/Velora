"use client";

import { GET_PRODUCTS } from "@/graphql/queries/get-products";
import type { ProductDto } from "@/types/product.dto";
import { useQuery } from "@apollo/client/react";
import { useCallback, useEffect, useRef, useState } from "react";

const LIMIT = 12;

type ProductsQueryData = {
  products: ProductDto[];
};

export function useInfiniteProducts() {
  const [hasMore, setHasMore] = useState(true);
  const [observerNode, setObserverNode] = useState<HTMLDivElement | null>(null);
  const [loadMoreError, setLoadMoreError] = useState<Error | null>(null);
  const initialized = useRef(false);
  const inFlight = useRef(false);

  const { data, loading, error, fetchMore } = useQuery<ProductsQueryData>(
    GET_PRODUCTS,
    {
      variables: {
        limit: LIMIT,
        offset: 0,
      },
      notifyOnNetworkStatusChange: true,
    },
  );

  const products = data?.products ?? [];
  const loadingMore = loading && products.length > 0;
  const queryError = error ?? loadMoreError;

  useEffect(() => {
    if (!data || initialized.current) return;

    initialized.current = true;
    setHasMore(products.length >= LIMIT);
  }, [data, products.length]);

  const loadMore = useCallback(async () => {
    if (inFlight.current || loading || !hasMore) return;

    inFlight.current = true;
    setLoadMoreError(null);

    try {
      const result = await fetchMore({
        variables: {
          limit: LIMIT,
          offset: products.length,
        },
        updateQuery: (previous, { fetchMoreResult }) => {
          if (!fetchMoreResult) return previous;

          const existing = previous.products ?? [];
          const existingIds = new Set(existing.map((product) => product.id));

          return {
            ...previous,
            products: [
              ...existing,
              ...fetchMoreResult.products.filter(
                (product) => !existingIds.has(product.id),
              ),
            ],
          };
        },
      });

      if (result.error) {
        setLoadMoreError(result.error);
        setHasMore(false);
        return;
      }

      setHasMore((result.data?.products.length ?? 0) >= LIMIT);
    } catch (err) {
      setLoadMoreError(
        err instanceof Error
          ? err
          : new Error("Не удалось загрузить товары"),
      );
      setHasMore(false);
    } finally {
      inFlight.current = false;
    }
  }, [fetchMore, hasMore, loading, products.length]);

  const setObserver = useCallback((node: HTMLDivElement | null) => {
    setObserverNode(node);
  }, []);

  useEffect(() => {
    if (!observerNode || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void loadMore();
        }
      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0,
      },
    );

    observer.observe(observerNode);

    return () => observer.disconnect();
  }, [hasMore, loadMore, observerNode]);

  return {
    products,
    loading,
    loadingMore,
    error: queryError,
    hasMore,
    loadMore,
    setObserver,
  };
}
