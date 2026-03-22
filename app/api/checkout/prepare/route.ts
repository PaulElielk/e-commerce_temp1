import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabaseClient";

interface CheckoutPrepareBody {
  items: { productId: string; quantity: number }[];
  paymentMethod?: "stripe" | "cash" | "p2p";
  currency?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutPrepareBody;
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Checkout items are required." }, { status: 400 });
    }

    const supabase = getSupabaseAdminClient();
    const productIds = body.items.map((item) => item.productId);
    const { data: products, error } = await supabase
      .from("products")
      .select("id, name, price")
      .in("id", productIds);

    if (error || !products) {
      return NextResponse.json({ error: "Failed to load products." }, { status: 500 });
    }

    const productMap = new Map(products.map((product) => [product.id, product]));
    const lineItems = body.items.map((item) => {
      const product = productMap.get(item.productId);
      return {
        productId: item.productId,
        name: product?.name ?? "Unknown product",
        quantity: item.quantity,
        unitPrice: product?.price ?? 0,
        lineTotal: (product?.price ?? 0) * item.quantity,
      };
    });

    const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const shipping = subtotal >= 200 ? 0 : 18;
    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const total = subtotal + shipping + tax;

    return NextResponse.json({
      paymentMethod: body.paymentMethod ?? "stripe",
      currency: body.currency ?? "USD",
      lineItems,
      summary: {
        subtotal,
        shipping,
        tax,
        total,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to prepare checkout data.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
