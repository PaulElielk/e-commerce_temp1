import { NextResponse } from "next/server";
import { fetchOrdersForUser } from "@/lib/store";
import { getSupabaseAdminClient } from "@/lib/supabaseClient";

export async function GET(request: Request) {
  try {
    const header = request.headers.get("authorization");
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: "Missing auth token." }, { status: 401 });
    }

    const supabase = getSupabaseAdminClient();
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) {
      return NextResponse.json({ error: "Invalid auth token." }, { status: 401 });
    }

    const orders = await fetchOrdersForUser(userData.user.id);
    return NextResponse.json({ orders });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch orders.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
