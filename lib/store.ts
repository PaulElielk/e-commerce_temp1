import { getSupabaseAdminClient } from "@/lib/supabaseClient";

export interface ProductRow {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  price: number;
  image: string;
  badge?: string | null;
  release_order?: number | null;
}

export interface OrderInputItem {
  product_id: string;
  quantity: number;
  unit_price: number;
}

export interface OrderRecord {
  id: string;
  user_id: string;
  status: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  payment_method: string;
}

export async function fetchProducts(params?: { category?: string; limit?: number }) {
  const supabase = getSupabaseAdminClient();
  let query = supabase.from("products").select("*").order("release_order", {
    ascending: false,
    nullsFirst: false,
  });
  if (params?.category) {
    query = query.eq("category", params.category);
  }
  if (params?.limit) {
    query = query.limit(params.limit);
  }
  const { data, error } = await query;
  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as ProductRow[];
}

export async function fetchProductById(id: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) {
    throw new Error(error.message);
  }
  return data as ProductRow;
}

export async function createOrder(params: {
  userId: string;
  items: OrderInputItem[];
  currency?: string;
  paymentMethod?: string;
  shipping?: number;
  tax?: number;
}) {
  const supabase = getSupabaseAdminClient();
  const currency = params.currency ?? "USD";
  const paymentMethod = params.paymentMethod ?? "stripe";
  const subtotal = params.items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0
  );
  const shipping = params.shipping ?? 0;
  const tax = params.tax ?? 0;
  const total = subtotal + shipping + tax;

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: params.userId,
      status: "pending",
      subtotal,
      shipping,
      tax,
      total,
      currency,
      payment_method: paymentMethod,
    })
    .select()
    .single();

  if (orderError) {
    throw new Error(orderError.message);
  }

  const orderItems = params.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.unit_price,
    line_total: item.unit_price * item.quantity,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
  if (itemsError) {
    throw new Error(itemsError.message);
  }

  return order as OrderRecord;
}

export async function fetchOrdersForUser(userId: string) {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return data ?? [];
}
