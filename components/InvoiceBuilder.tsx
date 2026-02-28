'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Plus,
  Trash2,
  Save,
  Send,
  Copy,
  Check,
  ChevronDown,
} from 'lucide-react'
import { LineItem, formatCurrency } from '@/lib/supabase'
import { demoBusiness, demoClients } from '@/lib/demo-data'

interface InvoiceFormData {
  // Business
  businessName: string
  businessCompany: string
  businessAddress: string
  businessEmail: string
  businessPhone: string
  // Client
  clientId: string
  clientName: string
  clientCompany: string
  clientEmail: string
  clientAddress: string
  // Invoice
  invoiceNumber: string
  issueDate: string
  dueDate: string
  // Items
  lineItems: LineItem[]
  // Pricing
  discountType: 'none' | 'percent' | 'flat'
  discountValue: number
  taxRate: number
  // Notes
  notes: string
  footer: string
}

function generateId() {
  return Math.random().toString(36).substr(2, 9)
}

function newLineItem(): LineItem {
  return { id: generateId(), description: '', quantity: 1, unitPrice: 0, total: 0 }
}

export default function InvoiceBuilder({ invoiceId }: { invoiceId?: string }) {
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const due30 = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const [form, setForm] = useState<InvoiceFormData>({
    businessName: demoBusiness.name,
    businessCompany: demoBusiness.company || '',
    businessAddress: demoBusiness.address || '',
    businessEmail: demoBusiness.email || '',
    businessPhone: demoBusiness.phone || '',
    clientId: '',
    clientName: '',
    clientCompany: '',
    clientEmail: '',
    clientAddress: '',
    invoiceNumber: `${demoBusiness.invoice_prefix}-00${demoBusiness.next_number}`,
    issueDate: today,
    dueDate: due30,
    lineItems: [newLineItem()],
    discountType: 'none',
    discountValue: 0,
    taxRate: demoBusiness.default_tax_rate,
    notes: '',
    footer: 'Thank you for your business!',
  })

  // Load invoice if editing
  useEffect(() => {
    if (!invoiceId) return
    // In a real app, fetch from API. Use demo data for now.
    const { demoInvoices } = require('@/lib/demo-data')
    const inv = demoInvoices.find((i: any) => i.id === invoiceId)
    if (!inv) return
    setForm({
      businessName: demoBusiness.name,
      businessCompany: demoBusiness.company || '',
      businessAddress: demoBusiness.address || '',
      businessEmail: demoBusiness.email || '',
      businessPhone: demoBusiness.phone || '',
      clientId: inv.client_id || '',
      clientName: inv.client_name,
      clientCompany: inv.client_company || '',
      clientEmail: inv.client_email || '',
      clientAddress: inv.client_address || '',
      invoiceNumber: inv.invoice_number,
      issueDate: inv.issue_date,
      dueDate: inv.due_date || due30,
      lineItems: inv.line_items,
      discountType: inv.discount_type,
      discountValue: inv.discount_value,
      taxRate: inv.tax_rate,
      notes: inv.notes || '',
      footer: inv.footer || 'Thank you for your business!',
    })
  }, [invoiceId])

  const updateField = useCallback(<K extends keyof InvoiceFormData>(key: K, value: InvoiceFormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }, [])

  const selectClient = useCallback((clientId: string) => {
    const client = demoClients.find(c => c.id === clientId)
    if (!client) return
    setForm(prev => ({
      ...prev,
      clientId,
      clientName: client.name,
      clientCompany: client.company || '',
      clientEmail: client.email || '',
      clientAddress: client.address || '',
    }))
  }, [])

  const updateLineItem = useCallback((id: string, field: keyof LineItem, value: string | number) => {
    setForm(prev => ({
      ...prev,
      lineItems: prev.lineItems.map(item => {
        if (item.id !== id) return item
        const updated = { ...item, [field]: value }
        updated.total = Number(updated.quantity) * Number(updated.unitPrice)
        return updated
      }),
    }))
  }, [])

  const addLineItem = useCallback(() => {
    setForm(prev => ({ ...prev, lineItems: [...prev.lineItems, newLineItem()] }))
  }, [])

  const removeLineItem = useCallback((id: string) => {
    setForm(prev => ({ ...prev, lineItems: prev.lineItems.filter(item => item.id !== id) }))
  }, [])

  // Calculate totals
  const subtotal = form.lineItems.reduce((sum, item) => sum + item.total, 0)
  const discountAmount = form.discountType === 'none' ? 0
    : form.discountType === 'percent' ? subtotal * (form.discountValue / 100)
    : form.discountValue
  const taxable = subtotal - discountAmount
  const taxAmount = taxable * (form.taxRate / 100)
  const total = taxable + taxAmount

  const handleSave = async (status: 'draft' | 'sent') => {
    setSaving(true)
    // Simulate save
    await new Promise(r => setTimeout(r, 500))
    setSaving(false)
    if (status === 'sent') {
      const url = `${window.location.origin}/invoice/${invoiceId || 'inv-new'}`
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } else {
      router.push('/dashboard')
    }
  }

  // --- Preview component (right panel) ---
  const PreviewPanel = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Invoice header */}
      <div className="p-8 pb-0">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center mb-3">
              <span className="text-white font-bold text-lg">
                {(form.businessCompany || form.businessName || 'A')[0].toUpperCase()}
              </span>
            </div>
            <div className="font-bold text-gray-900 text-lg">{form.businessCompany || form.businessName || 'Your Company'}</div>
            <div className="text-sm text-gray-500 mt-1 space-y-0.5">
              {form.businessName && form.businessCompany && <div>{form.businessName}</div>}
              {form.businessAddress && <div>{form.businessAddress}</div>}
              {form.businessEmail && <div>{form.businessEmail}</div>}
              {form.businessPhone && <div>{form.businessPhone}</div>}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Invoice</div>
            <div className="text-3xl font-bold text-gray-900">{form.invoiceNumber || 'INV-001'}</div>
            <div className="mt-3 space-y-1 text-sm text-gray-500">
              <div className="flex gap-4 justify-end">
                <span className="text-gray-400">Issued</span>
                <span className="font-medium text-gray-700">
                  {form.issueDate ? new Date(form.issueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                </span>
              </div>
              <div className="flex gap-4 justify-end">
                <span className="text-gray-400">Due</span>
                <span className="font-medium text-gray-700">
                  {form.dueDate ? new Date(form.dueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* From / To */}
        <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-100">
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">From</div>
            <div className="text-sm font-semibold text-gray-900">{form.businessCompany || form.businessName || 'Your Company'}</div>
            <div className="text-sm text-gray-500 mt-1 space-y-0.5">
              {form.businessAddress && <div>{form.businessAddress}</div>}
              {form.businessEmail && <div>{form.businessEmail}</div>}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">To</div>
            <div className="text-sm font-semibold text-gray-900">{form.clientName || 'Client Name'}</div>
            <div className="text-sm text-gray-500 mt-1 space-y-0.5">
              {form.clientCompany && <div>{form.clientCompany}</div>}
              {form.clientAddress && <div>{form.clientAddress}</div>}
              {form.clientEmail && <div>{form.clientEmail}</div>}
            </div>
          </div>
        </div>

        {/* Line items */}
        <table className="w-full mb-6">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Description</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider w-16">Qty</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider w-24">Price</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider w-24">Total</th>
            </tr>
          </thead>
          <tbody>
            {form.lineItems.map((item, i) => (
              <tr key={item.id} className={i % 2 === 0 ? '' : 'bg-gray-50/50'}>
                <td className="py-2.5 pr-4 text-sm text-gray-700">{item.description || <span className="text-gray-300">Item description</span>}</td>
                <td className="py-2.5 text-right text-sm text-gray-700 tabular-nums">{item.quantity}</td>
                <td className="py-2.5 text-right text-sm text-gray-700 tabular-nums">{formatCurrency(item.unitPrice)}</td>
                <td className="py-2.5 text-right text-sm font-medium text-gray-900 tabular-nums">{formatCurrency(item.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="border-t border-gray-100 pt-4 pb-8 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="tabular-nums text-gray-700">{formatCurrency(subtotal)}</span>
          </div>
          {form.discountType !== 'none' && discountAmount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Discount {form.discountType === 'percent' ? `(${form.discountValue}%)` : '(flat)'}
              </span>
              <span className="tabular-nums text-green-600">−{formatCurrency(discountAmount)}</span>
            </div>
          )}
          {form.taxRate > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax ({form.taxRate}%)</span>
              <span className="tabular-nums text-gray-700">{formatCurrency(taxAmount)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
            <span className="text-gray-900">Total</span>
            <span className="tabular-nums text-gray-900">{formatCurrency(total)}</span>
          </div>
        </div>

        {/* Notes */}
        {form.notes && (
          <div className="mb-6 pb-6 border-t border-gray-100 pt-6">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Notes</div>
            <p className="text-sm text-gray-600 leading-relaxed">{form.notes}</p>
          </div>
        )}

        {/* Footer */}
        {form.footer && (
          <div className="bg-gray-50 -mx-8 px-8 py-4 text-center text-sm text-gray-400 border-t border-gray-100">
            {form.footer}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-lg font-bold text-gray-900">
            {invoiceId ? `Edit ${form.invoiceNumber}` : 'New Invoice'}
          </h1>
          <p className="text-sm text-gray-400">Fill in the form — preview updates in real time</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSave('draft')}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <Save size={15} />
            Save Draft
          </button>
          <button
            onClick={() => handleSave('sent')}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {copied ? (
              <><Check size={15} /> Link Copied!</>
            ) : (
              <><Send size={15} /> Save & Send</>
            )}
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left: Form */}
        <div className="w-[480px] shrink-0 overflow-y-auto border-r border-gray-100 bg-[#f8f8f8]">
          <div className="p-6 space-y-6">
            {/* Business Info */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Your Business</h2>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Your name</label>
                    <input
                      type="text"
                      value={form.businessName}
                      onChange={e => updateField('businessName', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Alex Johnson"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
                    <input
                      type="text"
                      value={form.businessCompany}
                      onChange={e => updateField('businessCompany', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Company name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
                  <input
                    type="text"
                    value={form.businessAddress}
                    onChange={e => updateField('businessAddress', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="123 Main St, City, Country"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                    <input
                      type="email"
                      value={form.businessEmail}
                      onChange={e => updateField('businessEmail', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                    <input
                      type="tel"
                      value={form.businessPhone}
                      onChange={e => updateField('businessPhone', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Client */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Client</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Saved clients</label>
                  <select
                    value={form.clientId}
                    onChange={e => selectClient(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    <option value="">Select a client…</option>
                    {demoClients.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}{c.company ? ` — ${c.company}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Client name *</label>
                    <input
                      type="text"
                      value={form.clientName}
                      onChange={e => updateField('clientName', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
                    <input
                      type="text"
                      value={form.clientCompany}
                      onChange={e => updateField('clientCompany', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Acme Corp"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    value={form.clientEmail}
                    onChange={e => updateField('clientEmail', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="client@company.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
                  <input
                    type="text"
                    value={form.clientAddress}
                    onChange={e => updateField('clientAddress', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="456 Client Ave, City"
                  />
                </div>
              </div>
            </section>

            {/* Invoice Details */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Invoice Details</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Invoice number</label>
                  <input
                    type="text"
                    value={form.invoiceNumber}
                    onChange={e => updateField('invoiceNumber', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Issue date</label>
                    <input
                      type="date"
                      value={form.issueDate}
                      onChange={e => updateField('issueDate', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Due date</label>
                    <input
                      type="date"
                      value={form.dueDate}
                      onChange={e => updateField('dueDate', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Line Items */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Line Items</h2>
              <div className="space-y-2">
                {form.lineItems.map((item, index) => (
                  <div key={item.id} className="group grid grid-cols-[1fr_60px_80px_80px_32px] gap-2 items-center">
                    <input
                      type="text"
                      value={item.description}
                      onChange={e => updateLineItem(item.id, 'description', e.target.value)}
                      placeholder={`Item ${index + 1} description`}
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={e => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="1"
                      className="px-2 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center tabular-nums"
                      placeholder="Qty"
                    />
                    <input
                      type="number"
                      value={item.unitPrice || ''}
                      onChange={e => updateLineItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="px-2 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-right tabular-nums"
                      placeholder="Price"
                    />
                    <div className="px-2 py-2 text-sm font-medium text-gray-900 text-right tabular-nums bg-gray-50 rounded-lg border border-gray-100">
                      {formatCurrency(item.total)}
                    </div>
                    <button
                      onClick={() => removeLineItem(item.id)}
                      className="p-1 text-gray-300 hover:text-red-400 transition-colors rounded opacity-0 group-hover:opacity-100"
                      disabled={form.lineItems.length === 1}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={addLineItem}
                className="mt-3 flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
              >
                <Plus size={15} />
                Add line item
              </button>
            </section>

            {/* Pricing */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Pricing</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Discount</label>
                  <div className="flex gap-2">
                    <select
                      value={form.discountType}
                      onChange={e => updateField('discountType', e.target.value as any)}
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    >
                      <option value="none">No discount</option>
                      <option value="percent">Percentage (%)</option>
                      <option value="flat">Flat amount ($)</option>
                    </select>
                    {form.discountType !== 'none' && (
                      <input
                        type="number"
                        value={form.discountValue || ''}
                        onChange={e => updateField('discountValue', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="0.01"
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
                        placeholder={form.discountType === 'percent' ? '10' : '100'}
                      />
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Tax rate (%)</label>
                  <input
                    type="number"
                    value={form.taxRate || ''}
                    onChange={e => updateField('taxRate', parseFloat(e.target.value) || 0)}
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
                    placeholder="8.5"
                  />
                </div>
              </div>

              {/* Running totals */}
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span><span className="tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                {form.discountType !== 'none' && discountAmount > 0 && (
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Discount</span><span className="tabular-nums text-green-600">−{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                {form.taxRate > 0 && (
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Tax</span><span className="tabular-nums">{formatCurrency(taxAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-gray-900 pt-1.5 border-t border-gray-100">
                  <span>Total</span><span className="tabular-nums text-lg">{formatCurrency(total)}</span>
                </div>
              </div>
            </section>

            {/* Notes & Footer */}
            <section className="bg-white rounded-xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Notes & Footer</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Notes / Payment terms</label>
                  <textarea
                    value={form.notes}
                    onChange={e => updateField('notes', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    placeholder="Payment due within 30 days. Bank transfer preferred."
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Footer text</label>
                  <input
                    type="text"
                    value={form.footer}
                    onChange={e => updateField('footer', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Thank you for your business!"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 overflow-y-auto bg-[#f0f0f0] p-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 text-center">Preview</div>
            <PreviewPanel />
          </div>
        </div>
      </div>
    </div>
  )
}
