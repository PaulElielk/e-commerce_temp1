import { notFound } from "next/navigation";
import { ProductPage } from "@/components/product/ProductPage";
import { getProductDetail } from "@/content/product-content";
import { shopContent, type ShopProduct } from "@/content/shop-content";

interface ProductParams {
  id: string;
}

export default async function ProductDetailRoute({
  params,
}: {
  params: Promise<ProductParams>;
}) {
  const { id } = await params;
  const product = shopContent.products.find((item) => item.id === id);

  if (!product) {
    return notFound();
  }

  const detail = getProductDetail(id);
  const recommendations = getRecommendations(product, shopContent.products);

  return (
    <ProductPage
      content={shopContent}
      product={product}
      detail={detail}
      recommendations={recommendations}
    />
  );
}

function getRecommendations(product: ShopProduct, products: ShopProduct[]): ShopProduct[] {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  const fallback = products.filter((item) => item.id !== product.id);
  return (sameCategory.length >= 3 ? sameCategory : fallback).slice(0, 3);
}
