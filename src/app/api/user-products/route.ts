import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

// GET /api/user-products  → lista proizvoda koje je user izabrao
export async function GET() {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "Not authenticated" },
      { status: 401 }
    );
  }

  const { data, error } = await supabase
    .from("user_products")
    .select("id, product_id")
    .eq("user_id", user.id);

  if (error) {
    console.error("Error fetching user products:", error);
    return NextResponse.json(
      { error: "Failed to fetch user products" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    items: data || [],
  });
}

// POST /api/user-products  → dodaj proizvod u listu usera
export async function POST(request: Request) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "Not authenticated" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { product_id } = body;

  if (!product_id) {
    return NextResponse.json(
      { error: "product_id is required" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("user_products")
    .insert([
      {
        user_id: user.id,
        product_id,
      },
    ])
    .select()
    .single();

  if (error) {
    // ako već postoji (unique constraint), samo vrati success
    if ((error as any).code === "23505") {
      return NextResponse.json({ alreadyExists: true }, { status: 200 });
    }

    console.error("Error inserting user_product:", error);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 }
    );
  }

  return NextResponse.json({ item: data }, { status: 201 });
}
