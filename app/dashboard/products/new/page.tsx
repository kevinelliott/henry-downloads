"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase"
import { slugify } from "@/lib/utils"

export default function NewProductPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    type: "ebook",
    file_url: "",
    cover_url: "",
    is_free: false,
    is_published: false,
  })

  function set(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setError("Not authenticated"); setLoading(false); return }

    const price = form.is_free ? 0 : parseFloat(form.price) || 0
    const slug = slugify(form.title) + "-" + Math.random().toString(36).slice(2, 7)

    const { error: err } = await supabase.from("products").insert({
      user_id: user.id,
      title: form.title,
      slug,
      description: form.description,
      price,
      type: form.type,
      file_url: form.file_url || null,
      cover_url: form.cover_url || null,
      is_published: form.is_published,
    })

    if (err) { setError(err.message); setLoading(false); return }
    router.push("/dashboard/products")
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/products" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-block">
          ← Back to products
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">New Product</h1>
        <p className="text-gray-500 mt-1">Create a digital product to sell</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-xl">{error}</div>}

        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Product title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              required
              placeholder="e.g. Notion Dashboard Template"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={4}
              placeholder="Describe what buyers get..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Product type</label>
            <select
              value={form.type}
              onChange={(e) => set("type", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="ebook">eBook / PDF</option>
              <option value="template">Template</option>
              <option value="software">Software / Tool</option>
              <option value="course">Course</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <input
                type="checkbox"
                id="is_free"
                checked={form.is_free}
                onChange={(e) => set("is_free", e.target.checked)}
                className="rounded"
              />
              <label htmlFor="is_free" className="text-sm font-medium text-gray-700">Free product</label>
            </div>
            {!form.is_free && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => set("price", e.target.value)}
                    min="0"
                    step="0.01"
                    placeholder="9.99"
                    className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <h2 className="font-semibold text-gray-900">Files & Media</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">File URL</label>
            <input
              type="url"
              value={form.file_url}
              onChange={(e) => set("file_url", e.target.value)}
              placeholder="https://... (Supabase Storage URL)"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-xs text-gray-400 mt-1">Upload to Supabase Storage and paste the URL here</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover image URL</label>
            <input
              type="url"
              value={form.cover_url}
              onChange={(e) => set("cover_url", e.target.value)}
              placeholder="https://... (optional cover image)"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="is_published"
              checked={form.is_published}
              onChange={(e) => set("is_published", e.target.checked)}
              className="rounded"
            />
            <div>
              <label htmlFor="is_published" className="text-sm font-medium text-gray-700">Publish immediately</label>
              <p className="text-xs text-gray-400 mt-0.5">Make this product publicly visible and purchasable</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Product"}
          </button>
          <Link
            href="/dashboard/products"
            className="px-6 py-3 rounded-xl font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
