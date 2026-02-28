'use client'

import { useState } from 'react'
import { Download, CheckCircle, AlertCircle, Clock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { demoInvoices, demoBusiness } from '@/lib/demo-data'
import { formatCurrency, getInvoiceStatus, getDaysUntilDue } from '@/lib/supabase'

export default function InvoicePage({ params }: { params: { id: string } }) {
  const [markingPaid, setMarkingPaid] = useState(false)
  const [markedPaid, setMarkedPaid] = useState(false)

  const invoice = demoInvoices.find(inv => inv.id === params.id) || demoInvoices[0]
  const business = demoBusiness
  const computedStatus = markedPaid ? 'paid' : getInvoiceStatus(invoice)
  const daysUntilDue = invoice.due_date ? getDaysUntilDue(invoice.due_date) : null

  const handleMarkPaid = async () => {
    setMarkingPaid(true)
    await new Promise(r => setTimeout(r, 800))
    setMarkingPaid(false)
    setMarkedPaid(true)
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Status Banner - hidden on print */}
      <div className={`no-print py-3 px-6 text-center text-sm font-medium ${
        computedStatus === 'paid'
          ? 'bg-green-500 text-white'
          : computedStatus === 'overdue'
          ? 'bg-red-500 text-white'
          : 'bg-amber-500 text-white'
      }`}>
        {computedStatus === 'paid' && (
          <span className="flex items-center justify-center gap-2">
            <CheckCircle size={16} />
            PAID — This invoice has been paid. Thank you!
          </span>
        )}
        {computedStatus === 'overdue' && daysUntilDue !== null && (
          <span className="flex items-center justify-center gap-2">
            <AlertCircle size={16} />
            OVERDUE — This invoice was due {Math.abs(daysUntilDue)} day{Math.abs(daysUntilDue) !== 1 ? 's' : ''} ago. Please pay as soon as possible.
          </span>
        )}
        {computedStatus === 'sent' && daysUntilDue !== null && (
          <span className="flex items-center justify-center gap-2">
            <Clock size={16} />
            {daysUntilDue === 0 ? 'Due today' : `Due in ${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''}`}
          </span>
        )}
        {computedStatus === 'draft' && (
          <span>Draft — This invoice is not yet sent</span>
        )}
      </div>

      {/* Actions bar - hidden on print */}
      <div className="no-print bg-white border-b border-gray-100 px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={16} />
            Henry Invoices
          </Link>
          <div className="flex items-center gap-3">
            {!markedPaid && computedStatus !== 'paid' && (
              <button
                onClick={handleMarkPaid}
                disabled={markingPaid}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-70"
              >
                <CheckCircle size={15} />
                {markingPaid ? 'Marking...' : 'Mark as Paid'}
              </button>
            )}
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <Download size={15} />
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Document */}
      <div className="py-10 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:rounded-none print:border-none">
          {/* Invoice content */}
          <div className="p-10">
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-2xl">
                    {(business.company || business.name)[0].toUpperCase()}
                  </span>
                </div>
                <div className="font-bold text-gray-900 text-xl">{business.company || business.name}</div>
                <div className="text-sm text-gray-500 mt-2 space-y-1">
                  {business.company && <div className="text-gray-600">{business.name}</div>}
                  {business.address && <div>{business.address}</div>}
                  {business.city && <div>{business.city}</div>}
                  {business.email && <div>{business.email}</div>}
                  {business.phone && <div>{business.phone}</div>}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Invoice</div>
                <div className="text-4xl font-bold text-gray-900">{invoice.invoice_number}</div>
                <div className="mt-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${
                    computedStatus === 'paid' ? 'bg-green-50 text-green-700' :
                    computedStatus === 'overdue' ? 'bg-red-50 text-red-700' :
                    computedStatus === 'sent' ? 'bg-blue-50 text-blue-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      computedStatus === 'paid' ? 'bg-green-500' :
                      computedStatus === 'overdue' ? 'bg-red-500' :
                      computedStatus === 'sent' ? 'bg-blue-500' :
                      'bg-gray-400'
                    }`} />
                    {computedStatus.charAt(0).toUpperCase() + computedStatus.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* From / To / Dates */}
            <div className="grid grid-cols-3 gap-8 mb-10 pb-10 border-b-2 border-gray-100">
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">From</div>
                <div className="text-sm font-semibold text-gray-900">{business.company || business.name}</div>
                <div className="text-sm text-gray-500 mt-1 space-y-0.5">
                  {business.address && <div>{business.address}</div>}
                  {business.city && <div>{business.city}</div>}
                  {business.email && <div>{business.email}</div>}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Billed to</div>
                <div className="text-sm font-semibold text-gray-900">{invoice.client_name}</div>
                <div className="text-sm text-gray-500 mt-1 space-y-0.5">
                  {invoice.client_company && <div>{invoice.client_company}</div>}
                  {invoice.client_address && <div>{invoice.client_address}</div>}
                  {invoice.client_email && <div>{invoice.client_email}</div>}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Details</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-400">Issue date</span>
                    <span className="font-medium text-gray-700">
                      {new Date(invoice.issue_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  {invoice.due_date && (
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-400">Due date</span>
                      <span className={`font-medium ${computedStatus === 'overdue' ? 'text-red-600' : 'text-gray-700'}`}>
                        {new Date(invoice.due_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  )}
                  {invoice.paid_at && (
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-400">Paid on</span>
                      <span className="font-medium text-green-600">
                        {new Date(invoice.paid_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Line items table */}
            <table className="w-full mb-8">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left pb-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="text-center pb-3 text-xs font-bold text-gray-500 uppercase tracking-wider w-20">Qty</th>
                  <th className="text-right pb-3 text-xs font-bold text-gray-500 uppercase tracking-wider w-28">Unit Price</th>
                  <th className="text-right pb-3 text-xs font-bold text-gray-500 uppercase tracking-wider w-28">Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.line_items.map((item, i) => (
                  <tr key={item.id} className={`${i % 2 === 1 ? 'bg-gray-50/70' : ''}`}>
                    <td className="py-3.5 pr-4 text-sm text-gray-800 font-medium">{item.description}</td>
                    <td className="py-3.5 text-center text-sm text-gray-600 tabular-nums">{item.quantity}</td>
                    <td className="py-3.5 text-right text-sm text-gray-600 tabular-nums">{formatCurrency(item.unitPrice)}</td>
                    <td className="py-3.5 text-right text-sm font-semibold text-gray-900 tabular-nums">{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-10">
              <div className="w-72 space-y-2">
                <div className="flex justify-between text-sm py-1">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="tabular-nums font-medium text-gray-700">{formatCurrency(invoice.subtotal)}</span>
                </div>
                {invoice.discount_type !== 'none' && invoice.discount_amount > 0 && (
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-gray-500">
                      Discount {invoice.discount_type === 'percent' ? `(${invoice.discount_value}%)` : '(flat)'}
                    </span>
                    <span className="tabular-nums font-medium text-green-600">−{formatCurrency(invoice.discount_amount)}</span>
                  </div>
                )}
                {invoice.tax_rate > 0 && (
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-gray-500">Tax ({invoice.tax_rate}%)</span>
                    <span className="tabular-nums font-medium text-gray-700">{formatCurrency(invoice.tax_amount)}</span>
                  </div>
                )}
                <div className="border-t-2 border-gray-200 pt-3 flex justify-between">
                  <span className="text-lg font-bold text-gray-900">Total Due</span>
                  <span className="text-2xl font-bold text-gray-900 tabular-nums">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Notes & Payment Terms</div>
                <p className="text-sm text-gray-600 leading-relaxed">{invoice.notes}</p>
              </div>
            )}

            {/* Payment instructions */}
            {business.payment_instructions && (
              <div className="mb-8 p-6 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Payment Instructions</div>
                <p className="text-sm text-indigo-700 leading-relaxed">{business.payment_instructions}</p>
              </div>
            )}

            {/* Footer */}
            {invoice.footer && (
              <div className="text-center pt-8 border-t border-gray-100">
                <p className="text-gray-400 text-sm">{invoice.footer}</p>
                {business.email && (
                  <p className="text-gray-400 text-xs mt-1">Questions? Contact us at {business.email}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
