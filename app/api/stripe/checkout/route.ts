import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { stripe } from "@/lib/stripe"

function createSupabase() {
  // Service role for server-side order creation
  const { createClient } = require("@supabase/supabase-js")
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
  )
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { productId, buyerEmail, free } = body

  const supabase = createSupabase()

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .eq("is_published", true)
    .single()

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 })
  }

  // Handle free product
  if (free || product.price === 0) {
    if (!buyerEmail) {
      return NextResponse.json({ error: "Email required for free downloads" }, { status: 400 })
    }

    const downloadToken = crypto.randomUUID()
    const tokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()

    const { error } = await supabase.from("orders").insert({
      product_id: product.id,
      seller_id: product.user_id,
      buyer_email: buyerEmail,
      amount: 0,
      status: "paid",
      download_token: downloadToken,
      token_expires_at: tokenExpiresAt,
    })

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    // Increment sales_count
    await supabase.from("products").update({ sales_count: (product.sales_count || 0) + 1 }).eq("id", product.id)

    return NextResponse.json({ downloadToken })
  }

  // Paid product — Stripe checkout
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured. Add STRIPE_SECRET_KEY to env." }, { status: 503 })
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  const downloadToken = crypto.randomUUID()
  const tokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()

  // Create pending order
  const { data: order, error: orderError } = await supabase.from("orders").insert({
    product_id: product.id,
    seller_id: product.user_id,
    buyer_email: "pending@checkout",
    amount: product.price,
    status: "pending",
    download_token: downloadToken,
    token_expires_at: tokenExpiresAt,
  }).select().single()

  if (orderError) return NextResponse.json({ error: orderError.message }, { status: 500 })

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.title,
            description: product.description || undefined,
            images: product.cover_url ? [product.cover_url] : undefined,
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${appUrl}/download/${downloadToken}`,
    cancel_url: `${appUrl}/p/${product.slug}`,
    customer_email: undefined,
    metadata: {
      order_id: order.id,
      product_id: product.id,
      download_token: downloadToken,
    },
  } as any)

  return NextResponse.json({ url: session.url })
}
