"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function BuyButton({ product }: { product: any }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [showEmail, setShowEmail] = useState(false)
  const router = useRouter()

  async function handleBuy() {
    if (product.price === 0) {
      setShowEmail(true)
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || "Checkout failed")
        setLoading(false)
      }
    } catch {
      alert("Something went wrong")
      setLoading(false)
    }
  }

  async function handleFreeDownload(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, buyerEmail: email, free: true }),
      })
      const data = await res.json()
      if (data.downloadToken) {
        router.push(`/download/${data.downloadToken}`)
      } else {
        alert(data.error || "Failed to generate download")
        setLoading(false)
      }
    } catch {
      alert("Something went wrong")
      setLoading(false)
    }
  }

  if (showEmail && product.price === 0) {
    return (
      <form onSubmit={handleFreeDownload} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="your@email.com"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-3.5 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
        >
          {loading ? "Generating link..." : "Get Free Download"}
        </button>
      </form>
    )
  }

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      className={`w-full py-3.5 rounded-xl font-semibold text-lg transition-colors disabled:opacity-50 ${
        product.price === 0
          ? "bg-emerald-600 text-white hover:bg-emerald-700"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
    >
      {loading ? "Loading..." : product.price === 0 ? "Download Free" : "Buy Now"}
    </button>
  )
}
