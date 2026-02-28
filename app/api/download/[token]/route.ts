import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
)

export async function GET(req: NextRequest, { params }: { params: { token: string } }) {
  const { data: order } = await supabase
    .from("orders")
    .select("*, products(file_url, title)")
    .eq("download_token", params.token)
    .single()

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (order.status !== "paid") return NextResponse.json({ error: "Not paid" }, { status: 403 })

  const now = new Date()
  const expires = new Date(order.token_expires_at)
  if (now > expires) return NextResponse.json({ error: "Link expired" }, { status: 410 })

  const maxDownloads = order.max_downloads || 5
  if (order.download_count >= maxDownloads) {
    return NextResponse.json({ error: "Download limit reached" }, { status: 403 })
  }

  const product = order.products as any
  if (!product?.file_url) {
    return NextResponse.json({ error: "File not available" }, { status: 404 })
  }

  // Increment download count
  await supabase
    .from("orders")
    .update({ download_count: order.download_count + 1 })
    .eq("id", order.id)

  // Redirect to the actual file URL (Supabase Storage or external)
  return NextResponse.redirect(product.file_url)
}
