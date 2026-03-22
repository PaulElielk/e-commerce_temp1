import { CartPage, type CartLineItem } from "@/components/cart/CartPage";
import { cartContent } from "@/content/cart-content";
import { shopContent } from "@/content/shop-content";

function buildCartItems(): CartLineItem[] {
  const items: CartLineItem[] = [];
  for (const seed of cartContent.items) {
    const product = shopContent.products.find((item) => item.id === seed.productId);
    if (!product) {
      continue;
    }
    items.push({
      product,
      quantity: seed.quantity,
      note: seed.note,
    });
  }
  return items;
}

function formatCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export default function CartRoute() {
  const items = buildCartItems();
  const subtotal = formatCurrency(
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );
  const shipping = subtotal >= 200 ? 0 : 18;
  const tax = formatCurrency(subtotal * 0.08);
  const total = formatCurrency(subtotal + shipping + tax);

  return (
    <CartPage
      content={cartContent}
      items={items}
      subtotal={subtotal}
      shipping={shipping}
      tax={tax}
      total={total}
    />
  );
}
