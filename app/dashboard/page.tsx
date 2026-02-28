'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Plus,
  Eye,
  Edit3,
  CheckCircle,
  Download,
  Copy,
  TrendingUp,
  Clock,
  AlertCircle,
  DollarSign,
  MoreHorizontal,
  FileText,
} from 'lucide-react'
import { demoInvoices } from '@/lib/demo-data'
import { formatCurrency, getInvoiceStatus, Invoice } from '@/lib/supabase'

type StatusFilter = 'all' | 'draft' | 'sent' | 'paid' | 'overdue'

const statusConfig = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-600' },
  sent: { label: 'Sent', className: 'bg-blue-50 text-blue-700' },
  paid: { label: 'Paid', className: 'bg-green-50 text-green-700' },
  overdue: { label: 'Overdue', className: 'bg-red-50 text-red-700' },
}

function StatusBadge({ status }: { status: keyof typeof statusConfig }) {
  const config = statusConfig[status]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'draft' ? 'bg-gray-400' :
        status === 'sent' ? 'bg-blue-500' :
        status === 'paid' ? 'bg-green-500' : 'bg-red-500'
      }`} />
      {config.label}
    </span>
  )
}

export default function DashboardPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const invoices = demoInvoices

  // Compute stats
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0)
  const outstanding = invoices
    .filter(inv => getInvoiceStatus(inv) === 'sent')
    .reduce((sum, inv) => sum + inv.total, 0)
  const overdue = invoices
    .filter(inv => getInvoiceStatus(inv) === 'overdue')
    .reduce((sum, inv) => sum + inv.total, 0)
  const paidThisMonth = invoices
    .filter(inv => {
      if (inv.status !== 'paid' || !inv.paid_at) return false
      const paidDate = new Date(inv.paid_at)
      const now = new Date()
      return paidDate.getMonth() === now.getMonth() && paidDate.getFullYear() === now.getFullYear()
    })
    .reduce((sum, inv) => sum + inv.total, 0)

  const filteredInvoices = invoices.filter(inv => {
    if (statusFilter === 'all') return true
    return getInvoiceStatus(inv) === statusFilter
  })

  const copyLink = (id: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/invoice/${id}`)
    setOpenMenu(null)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, Alex</p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus size={16} />
          New Invoice
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {[
          {
            label: 'Total Invoiced',
            value: formatCurrency(totalInvoiced),
            icon: TrendingUp,
            iconBg: 'bg-indigo-50',
            iconColor: 'text-indigo-600',
            sub: 'All time',
          },
          {
            label: 'Outstanding',
            value: formatCurrency(outstanding),
            icon: Clock,
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-600',
            sub: 'Awaiting payment',
          },
          {
            label: 'Overdue',
            value: formatCurrency(overdue),
            icon: AlertCircle,
            iconBg: 'bg-red-50',
            iconColor: 'text-red-600',
            sub: 'Past due date',
          },
          {
            label: 'Paid This Month',
            value: formatCurrency(paidThisMonth),
            icon: DollarSign,
            iconBg: 'bg-green-50',
            iconColor: 'text-green-600',
            sub: 'February 2026',
          },
        ].map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${card.iconBg} rounded-lg flex items-center justify-center`}>
                  <Icon size={20} className={card.iconColor} />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 tabular-nums mb-1">{card.value}</div>
              <div className="text-sm font-medium text-gray-700">{card.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{card.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Invoice List */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-1">
            {(['all', 'draft', 'sent', 'paid', 'overdue'] as StatusFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${
                  statusFilter === filter
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="text-sm text-gray-400">{filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Table */}
        {filteredInvoices.length === 0 ? (
          <div className="py-20 text-center">
            <FileText size={48} className="text-gray-200 mx-auto mb-4" />
            <h3 className="text-gray-900 font-medium mb-1">No invoices yet</h3>
            <p className="text-gray-400 text-sm mb-6">Create your first invoice to get started</p>
            <Link href="/dashboard/new" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              <Plus size={15} />
              Create invoice
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Invoice</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Client</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Issue Date</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Due Date</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredInvoices.map((invoice) => {
                const computedStatus = getInvoiceStatus(invoice)
                return (
                  <tr key={invoice.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <Link href={`/dashboard/${invoice.id}/edit`} className="font-medium text-gray-900 hover:text-indigo-600 transition-colors text-sm">
                        {invoice.invoice_number}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{invoice.client_name}</div>
                      {invoice.client_company && (
                        <div className="text-xs text-gray-400">{invoice.client_company}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900 tabular-nums">
                        {formatCurrency(invoice.total)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500">
                        {new Date(invoice.issue_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500">
                        {invoice.due_date
                          ? new Date(invoice.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                          : '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={computedStatus} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/invoice/${invoice.id}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          title="View invoice"
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          href={`/dashboard/${invoice.id}/edit`}
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          title="Edit invoice"
                        >
                          <Edit3 size={15} />
                        </Link>
                        <button
                          className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                          title="Mark as paid"
                          onClick={() => {}}
                        >
                          <CheckCircle size={15} />
                        </button>
                        <button
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                          title="Copy link"
                          onClick={() => copyLink(invoice.id)}
                        >
                          <Copy size={15} />
                        </button>
                        <Link
                          href={`/invoice/${invoice.id}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          title="Download PDF"
                        >
                          <Download size={15} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
