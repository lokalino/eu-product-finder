import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

// GET /api/products
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const q = searchParams.get("q");
    const country = searchParams.get("country");
    const category = searchParams.get("category");
    const sort = searchParams.get("sort"); // price_asc, price_desc, trend_asc, trend_desc, newest

    const pageParam = searchParams.get("page");
    const pageSizeParam = searchParams.get("pageSize");

    const page = Math.max(1, pageParam ? parseInt(pageParam, 10) || 1 : 1);
    const pageSize = Math.min(
      50,
      Math.max(1, pageSizeParam ? parseInt(pageSizeParam, 10) || 12 : 12)
    );

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase.from("products").select("*");

    // search preko or: title ili category
    if (q && q.trim() !== "") {
      const term = q.trim();
      // npr. title ILI category sadrži termin (case-insensitive)
      query = query.or(
        `title.ilike.%${term}%,category.ilike.%${term}%`
      );
    }

    if (country) {
      query = query.eq("country", country);
    }

    if (category) {
      // tačan match kategorije (case-insensitive)
      query = query.ilike("category", category);
    }

    // sortiranje
    switch (sort) {
      case "price_asc":
        query = query.order("price", { ascending: true });
        break;
      case "price_desc":
        query = query.order("price", { ascending: false });
        break;
      case "trend_asc":
        query = query.order("trend_score", {
          ascending: true,
        });
        break;
      case "trend_desc":
        query = query.order("trend_score", {
          ascending: false,
        });
        break;
      case "newest":
      default:
        query = query.order("created_at", { ascending: false });
        break;
    }

    // paginacija
    query = query.range(from, to);

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching products:", error);
      return NextResponse.json(
        { error: "Failed to fetch products" },
        { status: 500 }
      );
    }

    const products = (data || []) as any[];

    return NextResponse.json({
      products,
      page,
      pageSize,
      total: null, // ako kasnije hoćeš total count, dodaćemo poseban upit sa count
    });
  } catch (err) {
    console.error("Error in /api/products:", err);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      title,
      price,
      image_url,
      category,
      country,
      trend_score,
      description,
      supplier_link,
    } = body;

    if (!title || typeof price !== "number") {
      return NextResponse.json(
        { error: "title and price are required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          title,
          price,
          image_url,
          category,
          country,
          trend_score,
          description,
          supplier_link,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error inserting product:", error);
      return NextResponse.json(
        { error: "Failed to insert product" },
        { status: 500 }
      );
    }

    return NextResponse.json({ product: data }, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/products:", err);
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
