import { CheckoutPage } from "@/components/checkout/CheckoutPage";
import type { CartLineItem } from "@/components/cart/CartPage";
import { cartContent } from "@/content/cart-content";
import { checkoutContent } from "@/content/checkout-content";
import { shopContent } from "@/content/shop-content";

function buildCheckoutItems(): CartLineItem[] {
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

export default function CheckoutRoute() {
  const items = buildCheckoutItems();
  const subtotal = formatCurrency(
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );
  const defaultShipping = checkoutContent.shippingOptions[0]?.price ?? 0;
  const shipping = subtotal >= 200 ? 0 : defaultShipping;
  const tax = formatCurrency(subtotal * 0.08);
  const total = formatCurrency(subtotal + shipping + tax);

  return (
    <CheckoutPage
      content={checkoutContent}
      items={items}
      subtotal={subtotal}
      shipping={shipping}
      tax={tax}
      total={total}
    />
  );
}
