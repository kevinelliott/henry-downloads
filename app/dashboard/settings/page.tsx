'use client'

import { useState } from 'react'
import { Save, Check, Building2, User, CreditCard, Hash } from 'lucide-react'
import { demoBusiness } from '@/lib/demo-data'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: demoBusiness.name,
    company: demoBusiness.company || '',
    address: demoBusiness.address || '',
    city: demoBusiness.city || '',
    country: demoBusiness.country || '',
    email: demoBusiness.email || '',
    phone: demoBusiness.phone || '',
    payment_instructions: demoBusiness.payment_instructions || '',
    invoice_prefix: demoBusiness.invoice_prefix,
    next_number: demoBusiness.next_number,
    default_tax_rate: demoBusiness.default_tax_rate,
  })

  const update = (key: string, value: string | number) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    // Simulate save
    await new Promise(r => setTimeout(r, 500))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Your profile appears on all invoices</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
        </button>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <section className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
              <User size={14} className="text-indigo-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-700">Personal Info</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Your name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Alex Johnson"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Company name</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => update('company', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="AJ Design Studio"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => update('phone', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Address */}
        <section className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
              <Building2 size={14} className="text-indigo-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-700">Business Address</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Street address</label>
              <input
                type="text"
                value={form.address}
                onChange={e => update('address', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="123 Main St, Suite 200"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={e => update('city', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="San Francisco, CA 94102"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Country</label>
                <input
                  type="text"
                  value={form.country}
                  onChange={e => update('country', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="United States"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Invoice Defaults */}
        <section className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
              <Hash size={14} className="text-indigo-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-700">Invoice Defaults</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Invoice prefix</label>
                <input
                  type="text"
                  value={form.invoice_prefix}
                  onChange={e => update('invoice_prefix', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
                  placeholder="INV"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Next number</label>
                <input
                  type="number"
                  value={form.next_number}
                  onChange={e => update('next_number', parseInt(e.target.value) || 1)}
                  min="1"
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Default tax rate (%)</label>
                <input
                  type="number"
                  value={form.default_tax_rate}
                  onChange={e => update('default_tax_rate', parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                  step="0.1"
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent tabular-nums"
                  placeholder="8.5"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Preview</label>
              <div className="px-3 py-2 bg-gray-50 rounded-lg border border-gray-100 text-sm font-mono text-gray-600">
                Next invoice: {form.invoice_prefix}-{String(form.next_number).padStart(3, '0')}
              </div>
            </div>
          </div>
        </section>

        {/* Payment Instructions */}
        <section className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
              <CreditCard size={14} className="text-indigo-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-700">Payment Instructions</h2>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Appears on every invoice. Include bank details, PayPal, etc.
            </label>
            <textarea
              value={form.payment_instructions}
              onChange={e => update('payment_instructions', e.target.value)}
              rows={4}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="Please pay via bank transfer within 30 days. Bank: Chase Bank, Account: 1234567890, Routing: 021000021"
            />
          </div>
        </section>
      </div>

      {/* Save button at bottom */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
        </button>
      </div>
    </div>
  )
}
