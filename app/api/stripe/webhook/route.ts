import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
)

export async function POST(req: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 })
  }

  const body = await req.text()
  const sig = req.headers.get("stripe-signature")
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!sig || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  }

  let event: any
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message)
    return NextResponse.json({ error: err.message }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object
    const { order_id, product_id, download_token } = session.metadata || {}
    const buyerEmail = session.customer_details?.email || session.customer_email || "unknown@buyer"

    console.log(`Payment succeeded for order ${order_id}, product ${product_id}`)

    // Mark order as paid
    await supabase
      .from("orders")
      .update({
        status: "paid",
        buyer_email: buyerEmail,
        stripe_payment_id: session.payment_intent,
      })
      .eq("id", order_id)

    // Increment product sales_count
    const { data: product } = await supabase.from("products").select("sales_count").eq("id", product_id).single()
    if (product) {
      await supabase.from("products").update({ sales_count: (product.sales_count || 0) + 1 }).eq("id", product_id)
    }

    // TODO: Send download link email to buyer
    // For now, log it
    console.log(`Download link for ${buyerEmail}: /download/${download_token}`)
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object
    console.log(`PaymentIntent ${pi.id} succeeded`)
  }

  return NextResponse.json({ received: true })
}
