"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase"

export default function SettingsForm({ profile, userEmail }: { profile: any; userEmail: string }) {
  const supabase = createClient()
  const [fullName, setFullName] = useState(profile?.full_name || "")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)
    await supabase.from("profiles").upsert({ id: profile?.id, full_name: fullName, email: userEmail })
    setLoading(false)
    setSuccess(true)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="font-semibold text-gray-900 mb-4">Profile</h2>
      <form onSubmit={handleSave} className="space-y-4">
        {success && <div className="bg-emerald-50 text-emerald-700 text-sm px-3 py-2 rounded-lg">Saved!</div>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
          <input
            type="email"
            value={userEmail}
            disabled
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Plan</label>
          <div className="flex items-center gap-2">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              profile?.plan === "pro" ? "bg-indigo-100 text-indigo-700" :
              profile?.plan === "growth" ? "bg-emerald-100 text-emerald-700" :
              "bg-gray-100 text-gray-600"
            }`}>
              {profile?.plan === "pro" ? "Pro" : profile?.plan === "growth" ? "Growth" : "Free"}
            </span>
            <span className="text-xs text-gray-400">
              {profile?.plan === "free" ? "· 3 products max" : "· Unlimited products"}
            </span>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  )
}
