export const dynamic = "force-dynamic"

import { createServerSupabaseClient } from "@/lib/supabase-server"
import SettingsForm from "./SettingsForm"

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  let profile: any = null
  if (user) {
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()
    profile = data
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account and billing</p>
      </div>

      <SettingsForm profile={profile} userEmail={user?.email || ""} />

      {/* Stripe Connect */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">
        <h2 className="font-semibold text-gray-900 mb-4">💳 Stripe Connect Setup</h2>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800 mb-4">
          Stripe Connect lets buyers pay you directly. Setup is a one-time manual process.
        </div>
        <ol className="space-y-3 text-sm text-gray-600">
          <li className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">1</span>
            <span>Go to <strong>dashboard.stripe.com</strong> and create or log in to your Stripe account</span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">2</span>
            <span>Enable <strong>Stripe Connect</strong> in your Stripe dashboard settings</span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">3</span>
            <span>Add your <strong>STRIPE_SECRET_KEY</strong> and <strong>STRIPE_WEBHOOK_SECRET</strong> to your environment variables</span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">4</span>
            <span>Set up a webhook endpoint pointing to <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">/api/stripe/webhook</code></span>
          </li>
          <li className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">5</span>
            <span>Deploy and start selling — all payments go directly to your Stripe account</span>
          </li>
        </ol>
      </div>

      {/* API Key */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">
        <h2 className="font-semibold text-gray-900 mb-2">API Access</h2>
        <p className="text-sm text-gray-500 mb-3">Use your API key to access the Henry API programmatically.</p>
        {profile?.api_key && (
          <div className="flex items-center gap-2">
            <code className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-mono text-gray-700">
              {profile.api_key}
            </code>
          </div>
        )}
        <p className="text-xs text-gray-400 mt-2">
          Include as <code className="bg-gray-100 px-1 rounded">Authorization: Bearer YOUR_KEY</code> header
        </p>
      </div>
    </div>
  )
}
