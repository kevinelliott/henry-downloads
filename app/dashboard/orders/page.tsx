export const dynamic = "force-dynamic"

import { createServerSupabaseClient } from "@/lib/supabase-server"
import { formatCurrency, formatDate } from "@/lib/utils"

export default async function OrdersPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  let orders: any[] = []
  if (user) {
    const { data } = await supabase
      .from("orders")
      .select("*, products(title, slug)")
      .eq("seller_id", user.id)
      .order("created_at", { ascending: false })
    orders = data || []
  }

  const totalRevenue = orders.filter((o) => o.status === "paid").reduce((s, o) => s + o.amount, 0)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-500 mt-1">
          {orders.length} orders · {formatCurrency(totalRevenue)} total revenue
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h2>
          <p className="text-gray-500">When customers purchase your products, their orders will appear here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Buyer</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Product</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Amount</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Date</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Downloads</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Download Link</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-6 py-4 text-sm text-gray-900">{o.buyer_email}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{(o.products as any)?.title}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{formatCurrency(o.amount)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${
                      o.status === "paid" ? "bg-emerald-50 text-emerald-700" :
                      o.status === "refunded" ? "bg-red-50 text-red-600" :
                      "bg-gray-100 text-gray-500"
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{formatDate(o.created_at)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{o.download_count} / {o.max_downloads || 5}</td>
                  <td className="px-6 py-4 text-sm">
                    {o.status === "paid" && o.download_token ? (
                      <a
                        href={`/download/${o.download_token}`}
                        target="_blank"
                        className="text-indigo-600 hover:underline text-xs font-mono"
                      >
                        /download/{o.download_token.slice(0, 8)}...
                      </a>
                    ) : (
                      <span className="text-gray-300 text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
