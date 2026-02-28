export const dynamic = "force-dynamic"

import { createServerSupabaseClient } from "@/lib/supabase-server"
import { notFound } from "next/navigation"
import Link from "next/link"
import ProductEditForm from "./ProductEditForm"
import { formatCurrency, formatDate } from "@/lib/utils"

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user?.id || "")
    .single()

  if (!product) notFound()

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("product_id", product.id)
    .order("created_at", { ascending: false })
    .limit(20)

  const totalRevenue = (orders || []).filter((o: any) => o.status === "paid").reduce((s: number, o: any) => s + o.amount, 0)

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/dashboard/products" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-block">
          ← Back to products
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
            <p className="text-gray-400 text-sm mt-1">
              Public URL:{" "}
              <Link href={`/p/${product.slug}`} target="_blank" className="text-indigo-600 hover:underline">
                /p/{product.slug}
              </Link>
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-emerald-600">{formatCurrency(totalRevenue)}</div>
            <div className="text-xs text-gray-400">{orders?.filter((o: any) => o.status === "paid").length || 0} sales</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Edit Form */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Edit Product</h2>
          <ProductEditForm product={product} />
        </div>

        {/* Sales list */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Sales</h2>
          {!orders || orders.length === 0 ? (
            <p className="text-gray-400 text-sm">No sales yet</p>
          ) : (
            <div className="space-y-3">
              {orders.map((o: any) => (
                <div key={o.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{o.buyer_email}</div>
                    <div className="text-xs text-gray-400">{formatDate(o.created_at)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      o.status === "paid" ? "bg-emerald-50 text-emerald-700" :
                      o.status === "refunded" ? "bg-red-50 text-red-600" :
                      "bg-gray-100 text-gray-500"
                    }`}>{o.status}</span>
                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(o.amount)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
