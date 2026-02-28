export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
)

const TOOLS = [
  {
    name: "list_products",
    description: "List digital products for a seller",
    inputSchema: {
      type: "object",
      properties: {
        api_key: { type: "string", description: "Your Henry API key" },
        limit: { type: "number", description: "Max results (default 50)" },
      },
      required: ["api_key"],
    },
  },
  {
    name: "get_product",
    description: "Get details for a specific product by ID",
    inputSchema: {
      type: "object",
      properties: {
        api_key: { type: "string" },
        product_id: { type: "string", description: "Product UUID" },
      },
      required: ["api_key", "product_id"],
    },
  },
  {
    name: "list_orders",
    description: "List orders for a seller with optional status filter",
    inputSchema: {
      type: "object",
      properties: {
        api_key: { type: "string" },
        status: { type: "string", enum: ["pending", "paid", "refunded"] },
        limit: { type: "number" },
      },
      required: ["api_key"],
    },
  },
  {
    name: "get_sales_stats",
    description: "Get aggregated sales statistics for a seller",
    inputSchema: {
      type: "object",
      properties: {
        api_key: { type: "string" },
      },
      required: ["api_key"],
    },
  },
]

async function getUserId(apiKey: string): Promise<string | null> {
  const { data } = await supabase.from("profiles").select("id").eq("api_key", apiKey).single()
  return data?.id || null
}

async function callTool(name: string, args: any) {
  const userId = await getUserId(args.api_key)
  if (!userId) return { error: "Invalid API key" }

  if (name === "list_products") {
    const limit = args.limit || 50
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(limit)
    return { products: data || [] }
  }

  if (name === "get_product") {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("id", args.product_id)
      .eq("user_id", userId)
      .single()
    return data ? { product: data } : { error: "Not found" }
  }

  if (name === "list_orders") {
    let q = supabase
      .from("orders")
      .select("*, products(title)")
      .eq("seller_id", userId)
      .order("created_at", { ascending: false })
      .limit(args.limit || 50)
    if (args.status) q = q.eq("status", args.status)
    const { data } = await q
    return { orders: data || [] }
  }

  if (name === "get_sales_stats") {
    const { data: orders } = await supabase
      .from("orders")
      .select("amount, status, product_id, products(title)")
      .eq("seller_id", userId)
      .eq("status", "paid")

    const totalRevenue = (orders || []).reduce((s: number, o: any) => s + o.amount, 0)
    const totalSales = orders?.length || 0

    const byProduct: Record<string, { title: string; revenue: number; sales: number }> = {}
    for (const o of orders || []) {
      const title = (o.products as any)?.title || o.product_id
      if (!byProduct[o.product_id]) byProduct[o.product_id] = { title, revenue: 0, sales: 0 }
      byProduct[o.product_id].revenue += o.amount
      byProduct[o.product_id].sales += 1
    }

    return {
      total_revenue: totalRevenue,
      total_sales: totalSales,
      top_products: Object.entries(byProduct)
        .map(([id, v]) => ({ id, ...v }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5),
    }
  }

  return { error: `Unknown tool: ${name}` }
}

export async function GET() {
  return NextResponse.json({
    name: "henry-downloads",
    description: "Henry Downloads MCP server — manage digital products and orders",
    tools: TOOLS,
  })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { method, params } = body

  if (method === "tools/list") {
    return NextResponse.json({ tools: TOOLS })
  }

  if (method === "tools/call") {
    const { name, arguments: args } = params
    const result = await callTool(name, args || {})
    return NextResponse.json({
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    })
  }

  return NextResponse.json({ error: `Unknown method: ${method}` }, { status: 400 })
}
