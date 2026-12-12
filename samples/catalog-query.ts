export type Category = "ea" | "indicator" | "course";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  price: number;
  releasedAt: string;
}

export type SortKey = "newest" | "price-asc" | "price-desc" | "name";

export interface CatalogQuery {
  category?: Category;
  search?: string;
  maxPrice?: number;
  sort?: SortKey;
  page?: number;
  pageSize?: number;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.releasedAt.localeCompare(a.releasedAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function queryCatalog(products: Product[], q: CatalogQuery = {}): Page<Product> {
  const term = q.search?.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (!q.category || p.category === q.category) &&
      (q.maxPrice === undefined || p.price <= q.maxPrice) &&
      (!term || p.name.toLowerCase().includes(term)),
  );

  const sorted = [...filtered].sort(comparators[q.sort ?? "newest"]);

  const pageSize = Math.max(1, q.pageSize ?? 12);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(Math.max(1, q.page ?? 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: sorted.length,
    totalPages,
  };
}
