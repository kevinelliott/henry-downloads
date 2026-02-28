import { createServerSupabaseClient } from "@/lib/supabase-server"
import Link from "next/link"

export default async function DownloadPage({ params }: { params: { token: string } }) {
  const supabase = await createServerSupabaseClient()

  const { data: order } = await supabase
    .from("orders")
    .select("*, products(title, file_url, type)")
    .eq("download_token", params.token)
    .single()

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Link not found</h1>
          <p className="text-gray-500">This download link doesn&apos;t exist or has been revoked.</p>
        </div>
      </div>
    )
  }

  const now = new Date()
  const expires = new Date(order.token_expires_at)
  const isExpired = now > expires
  const maxDownloads = order.max_downloads || 5
  const isExhausted = order.download_count >= maxDownloads
  const product = order.products as any

  if (order.status !== "paid") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">⏳</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment pending</h1>
          <p className="text-gray-500">This order hasn&apos;t been confirmed yet. Check back shortly.</p>
        </div>
      </div>
    )
  }

  if (isExpired) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-5xl mb-4">⏰</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Link expired</h1>
          <p className="text-gray-500 mb-4">
            This download link expired on {expires.toLocaleDateString()}. Download links are valid for 24 hours.
          </p>
          <p className="text-sm text-gray-400">Contact support with your order ID to get a new link.</p>
        </div>
      </div>
    )
  }

  if (isExhausted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-5xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Download limit reached</h1>
          <p className="text-gray-500">You&apos;ve reached the maximum number of downloads ({maxDownloads}) for this purchase.</p>
        </div>
      </div>
    )
  }

  const remainingDownloads = maxDownloads - order.download_count

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 mb-6">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="text-sm font-semibold text-gray-700">Henry Downloads</span>
          </Link>
          <div className="text-5xl mb-4">
            {product?.type === "ebook" ? "📖" :
             product?.type === "template" ? "📐" :
             product?.type === "software" ? "💻" :
             product?.type === "course" ? "🎓" : "📦"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
          <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            Purchase verified
          </div>

          <h1 className="text-xl font-bold text-gray-900 mb-1">{product?.title}</h1>
          <p className="text-gray-500 text-sm mb-6">
            {remainingDownloads} download{remainingDownloads !== 1 ? "s" : ""} remaining ·
            Expires {expires.toLocaleDateString()}
          </p>

          {product?.file_url ? (
            <DownloadButton
              token={params.token}
              fileUrl={product.file_url}
              title={product.title}
            />
          ) : (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-700">
              File not yet available. Contact the seller for assistance.
            </div>
          )}

          <p className="text-xs text-gray-400 mt-4">
            Order #{order.id.slice(0, 8)} · {order.buyer_email}
          </p>
        </div>
      </div>
    </div>
  )
}

function DownloadButton({ token, fileUrl, title }: { token: string; fileUrl: string; title: string }) {
  return (
    <a
      href={`/api/download/${token}`}
      className="block w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors"
    >
      Download {title}
    </a>
  )
}
