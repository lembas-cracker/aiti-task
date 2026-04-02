import { useSuspenseQuery } from "@tanstack/react-query";
import { useProductStore } from "../store/productsStore";
import type { Product } from "../types/product";
import type { GridSortModel } from "@mui/x-data-grid";

interface ProductsResponse {
  products: Product[];
  total: number;
}

const fetchProducts = async (
  page: number,
  limit: number,
  search: string,
  sort: GridSortModel,
): Promise<ProductsResponse> => {
  const skip = (page - 1) * limit;

  const baseUrl = search.trim() ? `https://dummyjson.com/products/search` : `https://dummyjson.com/products`;
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set("q", search.trim());
  }
  params.set("limit", String(limit));
  params.set("skip", String(skip));

  if (sort[0]) {
    params.set("sortBy", sort[0].field);
    params.set("order", sort[0].sort ?? "asc");
  }

  const url = `${baseUrl}?${params.toString()}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

  return {
    products: data.products,
    total: data.total,
  };
};

export function useProductsQuery(page: number, pageSize: number = 20) {
  const search = useProductStore((s) => s.search);
  const sort = useProductStore((s) => s.sort);

  return useSuspenseQuery({
    queryKey: ["products", page, pageSize, search, sort],
    queryFn: () => fetchProducts(page, pageSize, search, sort),
  });
}
