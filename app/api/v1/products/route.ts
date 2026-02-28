import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { slugify } from "@/lib/utils"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
)

async function getUser(req: NextRequest) {
  const auth = req.headers.get("authorization")
  if (!auth?.startsWith("Bearer ")) return null
  const apiKey = auth.slice(7)
  const { data } = await supabase.from("profiles").select("id").eq("api_key", apiKey).single()
  return data?.id || null
}

export async function GET(req: NextRequest) {
  const userId = await getUser(req)
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  return NextResponse.json({ products: products || [] })
}

export async function POST(req: NextRequest) {
  const userId = await getUser(req)
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const { title, description, price, type, file_url, cover_url, is_published } = body

  if (!title) return NextResponse.json({ error: "title is required" }, { status: 400 })

  const slug = slugify(title) + "-" + Math.random().toString(36).slice(2, 7)

  const { data: product, error } = await supabase.from("products").insert({
    user_id: userId,
    title,
    slug,
    description: description || null,
    price: price || 0,
    type: type || "ebook",
    file_url: file_url || null,
    cover_url: cover_url || null,
    is_published: is_published || false,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ product }, { status: 201 })
}
