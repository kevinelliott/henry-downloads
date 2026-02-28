export const dynamic = "force-dynamic"

import Link from "next/link"
import { createServerSupabaseClient } from "@/lib/supabase-server"
import { formatCurrency } from "@/lib/utils"

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  let totalRevenue = 0
  let totalSales = 0
  let productCount = 0
  let topProducts: any[] = []
  let recentOrders: any[] = []

  if (user) {
    const [ordersRes, productsRes] = await Promise.all([
      supabase
        .from("orders")
        .select("amount, product_id, created_at, buyer_email, status, products(title)")
        .eq("seller_id", user.id)
        .eq("status", "paid")
        .order("created_at", { ascending: false }),
      supabase
        .from("products")
        .select("id, title, sales_count, price")
        .eq("user_id", user.id)
        .order("sales_count", { ascending: false }),
    ])

    const orders = ordersRes.data || []
    const products = productsRes.data || []
    totalRevenue = orders.reduce((sum: number, o: any) => sum + (o.amount || 0), 0)
    totalSales = orders.length
    productCount = products.length
    topProducts = products.slice(0, 3)
    recentOrders = orders.slice(0, 5)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Your digital product sales overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="text-sm text-gray-500 mb-1">Total Revenue</div>
          <div className="text-3xl font-bold text-emerald-600">{formatCurrency(totalRevenue)}</div>
          <div className="text-xs text-gray-400 mt-1">0% platform fee</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="text-sm text-gray-500 mb-1">Total Sales</div>
          <div className="text-3xl font-bold text-gray-900">{totalSales}</div>
          <div className="text-xs text-gray-400 mt-1">paid orders</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="text-sm text-gray-500 mb-1">Products</div>
          <div className="text-3xl font-bold text-gray-900">{productCount}</div>
          <div className="text-xs text-gray-400 mt-1">
            <Link href="/dashboard/products/new" className="text-indigo-600 hover:underline">
              + Add product
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Top Products</h2>
            <Link href="/dashboard/products" className="text-sm text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          {topProducts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm mb-3">No products yet</p>
              <Link
                href="/dashboard/products/new"
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
              >
                Create your first product
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {topProducts.map((p: any) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{p.title}</div>
                    <div className="text-xs text-gray-400">{p.sales_count} sales</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">{formatCurrency(p.price)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Recent Orders</h2>
            <Link href="/dashboard/orders" className="text-sm text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm">No sales yet. Share your product links to start selling!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((o: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{o.buyer_email}</div>
                    <div className="text-xs text-gray-400">{(o.products as any)?.title}</div>
                  </div>
                  <div className="text-sm font-semibold text-emerald-600">+{formatCurrency(o.amount)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
