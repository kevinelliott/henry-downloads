import { createServerSupabaseClient } from "@/lib/supabase-server"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { formatCurrency } from "@/lib/utils"
import BuyButton from "./BuyButton"

export default async function PublicProductPage({ params }: { params: { slug: string } }) {
  const supabase = await createServerSupabaseClient()

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", params.slug)
    .eq("is_published", true)
    .single()

  if (!product) notFound()

  const typeLabels: Record<string, string> = {
    ebook: "eBook", template: "Template", software: "Software",
    course: "Course", other: "Digital Product",
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="text-sm font-semibold text-gray-700">Henry Downloads</span>
          </Link>
        </div>
      </header>

      {/* Product */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Left: Cover */}
          <div className="md:col-span-2">
            {product.cover_url ? (
              <div className="aspect-square relative rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                <Image src={product.cover_url} alt={product.title} fill className="object-cover" />
              </div>
            ) : (
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg">
                <span className="text-6xl">
                  {product.type === "ebook" ? "📖" :
                   product.type === "template" ? "📐" :
                   product.type === "software" ? "💻" :
                   product.type === "course" ? "🎓" : "📦"}
                </span>
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="md:col-span-3">
            <div className="mb-2">
              <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-medium">
                {typeLabels[product.type] || "Digital Product"}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-4">{product.title}</h1>

            {product.description && (
              <p className="text-gray-600 leading-relaxed mb-6 whitespace-pre-wrap">{product.description}</p>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              {product.sales_count > 0 && (
                <span>⭐ {product.sales_count} {product.sales_count === 1 ? "sale" : "sales"}</span>
              )}
              <span>🔒 Secure download</span>
              <span>⏱ 24h link expiry</span>
            </div>

            {/* Price & CTA */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    {product.price === 0 ? "Free" : formatCurrency(product.price)}
                  </div>
                  {product.price > 0 && (
                    <div className="text-xs text-gray-400 mt-0.5">One-time purchase</div>
                  )}
                </div>
              </div>

              <BuyButton product={product} />

              <p className="text-xs text-gray-400 mt-3 text-center">
                Secure checkout · Instant download link · 24h expiry
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
