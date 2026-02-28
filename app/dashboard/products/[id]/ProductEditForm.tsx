"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase"

export default function ProductEditForm({ product }: { product: any }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    title: product.title || "",
    description: product.description || "",
    price: product.price?.toString() || "0",
    type: product.type || "ebook",
    file_url: product.file_url || "",
    cover_url: product.cover_url || "",
    is_published: product.is_published || false,
  })

  function set(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    const { error: err } = await supabase
      .from("products")
      .update({
        title: form.title,
        description: form.description,
        price: parseFloat(form.price) || 0,
        type: form.type,
        file_url: form.file_url || null,
        cover_url: form.cover_url || null,
        is_published: form.is_published,
      })
      .eq("id", product.id)

    setLoading(false)
    if (err) { setError(err.message); return }
    setSuccess(true)
    router.refresh()
  }

  async function handleDelete() {
    if (!confirm("Delete this product? This cannot be undone.")) return
    await supabase.from("products").delete().eq("id", product.id)
    router.push("/dashboard/products")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg">{error}</div>}
      {success && <div className="bg-emerald-50 text-emerald-700 text-sm px-3 py-2 rounded-lg">Saved!</div>}

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
        <input type="text" value={form.title} onChange={(e) => set("title", e.target.value)} required
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
        <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Price (USD)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input type="number" value={form.price} onChange={(e) => set("price", e.target.value)} min="0" step="0.01"
              className="w-full border border-gray-200 rounded-lg pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
          <select value={form.type} onChange={(e) => set("type", e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
            <option value="ebook">eBook</option>
            <option value="template">Template</option>
            <option value="software">Software</option>
            <option value="course">Course</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">File URL</label>
        <input type="url" value={form.file_url} onChange={(e) => set("file_url", e.target.value)} placeholder="https://..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Cover image URL</label>
        <input type="url" value={form.cover_url} onChange={(e) => set("cover_url", e.target.value)} placeholder="https://..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" id="pub" checked={form.is_published} onChange={(e) => set("is_published", e.target.checked)} className="rounded" />
        <label htmlFor="pub" className="text-sm text-gray-700">Published (public & purchasable)</label>
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50">
          {loading ? "Saving..." : "Save Changes"}
        </button>
        <button type="button" onClick={handleDelete}
          className="text-red-500 hover:text-red-700 text-sm px-4 py-2 rounded-lg border border-red-100 hover:border-red-200 hover:bg-red-50">
          Delete
        </button>
      </div>
    </form>
  )
}
