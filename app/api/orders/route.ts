import { NextResponse } from "next/server";
import { createOrder } from "@/lib/store";
import { getSupabaseAdminClient } from "@/lib/supabaseClient";

interface OrderRequestBody {
  items: { productId: string; quantity: number }[];
  currency?: string;
  paymentMethod?: string;
  shipping?: number;
  tax?: number;
  accessToken?: string;
}

function getAuthToken(request: Request, body: OrderRequestBody) {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) {
    return header.slice(7);
  }
  return body.accessToken ?? null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderRequestBody;
    const token = getAuthToken(request, body);
    if (!token) {
      return NextResponse.json({ error: "Missing auth token." }, { status: 401 });
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Order items are required." }, { status: 400 });
    }

    const supabase = getSupabaseAdminClient();
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) {
      return NextResponse.json({ error: "Invalid auth token." }, { status: 401 });
    }

    const productIds = body.items.map((item) => item.productId);
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, price")
      .in("id", productIds);

    if (productsError || !products) {
      return NextResponse.json({ error: "Failed to load products." }, { status: 500 });
    }

    const priceMap = new Map(products.map((product) => [product.id, product.price]));
    const orderItems = body.items.map((item) => ({
      product_id: item.productId,
      quantity: item.quantity,
      unit_price: priceMap.get(item.productId) ?? 0,
    }));

    const order = await createOrder({
      userId: userData.user.id,
      items: orderItems,
      currency: body.currency,
      paymentMethod: body.paymentMethod,
      shipping: body.shipping,
      tax: body.tax,
    });

    return NextResponse.json({ order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create order.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
