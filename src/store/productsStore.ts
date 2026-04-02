// store/productStore.ts
import { create } from "zustand";
import type { Product } from "../types/product";
import type { GridSortModel } from "@mui/x-data-grid";

interface ProductStore {
  products: Map<number, Product>;
  search: string;
  sort: GridSortModel;
  pagination: {
    currentPage: number;
    total: number;
    pageSize: number;
    loadedPages: Set<number>;
  };
  loading: boolean;
  setSort: (model: GridSortModel) => void;
  hydrateSort: () => void;
  setProductsPage: (page: number, products: Product[], total: number) => void;
  setCurrentPage: (page: number) => void;
  setSearch: (value: string) => void;
}

const SORT_KEY = "productDataGridSort";

export const useProductStore = create<ProductStore>((set, get) => ({
  products: new Map(),
  search: "",
  sort: [],
  pagination: {
    currentPage: 1,
    total: 0,
    pageSize: 20,
    loadedPages: new Set<number>(),
  },
  loading: false,

  hydrateSort: () => {
    const saved = localStorage.getItem(SORT_KEY);
    if (saved) {
      set({ sort: JSON.parse(saved) });
    }
  },

  setSort: (model) => {
    localStorage.setItem(SORT_KEY, JSON.stringify(model));
    set({ sort: model });

    // resetting pagination when sorting changes
    set((state) => ({
      pagination: {
        ...state.pagination,
        currentPage: 1,
        loadedPages: new Set(),
      },
      products: new Map(),
    }));
  },

  setSearch: (value) =>
    set((state) => ({
      search: value,
      pagination: {
        ...state.pagination,
        currentPage: 1,
      },
    })),

  setProductsPage: (page, products, total) => {
    const currentProducts = get().products;
    const newProducts = new Map(currentProducts);

    // add products to Map with their id as key
    products.forEach((product) => {
      newProducts.set(product.id, product);
    });

    set((state) => ({
      products: newProducts,
      pagination: {
        ...state.pagination,
        total,
        loadedPages: new Set([...state.pagination.loadedPages, page]),
      },
    }));
  },

  setCurrentPage: (page) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        currentPage: page,
      },
    }));
  },
}));
