import { ShopPage } from "@/components/shop/ShopPage";
import { shopContent, type ShopCategory, type ShopProduct, type ShopSort } from "@/content/shop-content";

interface ShopSearchParams {
  category?: string;
  sort?: string;
}

function resolveCategory(categoryParam: string | undefined): ShopCategory {
  const values = new Set(shopContent.categories.map((item) => item.value));
  if (categoryParam && values.has(categoryParam as ShopCategory)) {
    return categoryParam as ShopCategory;
  }
  return "all";
}

function resolveSort(sortParam: string | undefined): ShopSort {
  const values = new Set(shopContent.sorts.map((item) => item.value));
  if (sortParam && values.has(sortParam as ShopSort)) {
    return sortParam as ShopSort;
  }
  return "featured";
}

function sortProducts(products: ShopProduct[], sort: ShopSort): ShopProduct[] {
  const sorted = [...products];
  switch (sort) {
    case "newest":
      return sorted.sort((a, b) => b.releaseOrder - a.releaseOrder);
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "featured":
    default:
      return sorted;
  }
}

export default async function ShopRoute({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  const params = await searchParams;
  const activeCategory = resolveCategory(params.category);
  const activeSort = resolveSort(params.sort);

  const filteredProducts =
    activeCategory === "all"
      ? shopContent.products
      : shopContent.products.filter((product) => product.category === activeCategory);

  const products = sortProducts(filteredProducts, activeSort);

  return (
    <ShopPage
      content={shopContent}
      products={products}
      activeCategory={activeCategory}
      activeSort={activeSort}
    />
  );
}
