'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Users, Mail, ExternalLink, ChevronRight, Building2 } from 'lucide-react'
import { demoClients, demoInvoices } from '@/lib/demo-data'
import { formatCurrency, getInvoiceStatus } from '@/lib/supabase'

export default function ClientsPage() {
  const [showNewClient, setShowNewClient] = useState(false)
  const [newClient, setNewClient] = useState({ name: '', company: '', email: '', address: '' })

  const clientsWithStats = demoClients.map(client => {
    const clientInvoices = demoInvoices.filter(inv => inv.client_id === client.id)
    const totalBilled = clientInvoices.reduce((sum, inv) => sum + inv.total, 0)
    const outstanding = clientInvoices
      .filter(inv => getInvoiceStatus(inv) === 'sent' || getInvoiceStatus(inv) === 'overdue')
      .reduce((sum, inv) => sum + inv.total, 0)
    return { ...client, invoiceCount: clientInvoices.length, totalBilled, outstanding, invoices: clientInvoices }
  })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-sm text-gray-500 mt-1">{demoClients.length} saved clients</p>
        </div>
        <button
          onClick={() => setShowNewClient(!showNewClient)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus size={16} />
          Add Client
        </button>
      </div>

      {/* New Client Form */}
      {showNewClient && (
        <div className="mb-6 bg-white rounded-xl border border-indigo-200 p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">New Client</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Name *</label>
              <input
                type="text"
                value={newClient.name}
                onChange={e => setNewClient(p => ({ ...p, name: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
              <input
                type="text"
                value={newClient.company}
                onChange={e => setNewClient(p => ({ ...p, company: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
              <input
                type="email"
                value={newClient.email}
                onChange={e => setNewClient(p => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="jane@acme.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
              <input
                type="text"
                value={newClient.address}
                onChange={e => setNewClient(p => ({ ...p, address: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="123 Main St, City"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              Save Client
            </button>
            <button
              onClick={() => setShowNewClient(false)}
              className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Clients grid */}
      {clientsWithStats.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 py-20 text-center">
          <Users size={48} className="text-gray-200 mx-auto mb-4" />
          <h3 className="text-gray-900 font-medium mb-1">No clients yet</h3>
          <p className="text-gray-400 text-sm mb-6">Add your first client to get started</p>
          <button
            onClick={() => setShowNewClient(true)}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            <Plus size={15} />
            Add client
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {clientsWithStats.map(client => (
            <div key={client.id} className="bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                      <span className="text-indigo-600 font-bold text-lg">
                        {client.name[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-lg">{client.name}</div>
                      {client.company && (
                        <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-0.5">
                          <Building2 size={13} />
                          {client.company}
                        </div>
                      )}
                      {client.email && (
                        <div className="flex items-center gap-1.5 text-sm text-gray-400 mt-1">
                          <Mail size={13} />
                          {client.email}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-8 text-right">
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Invoices</div>
                      <div className="font-semibold text-gray-900">{client.invoiceCount}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Total Billed</div>
                      <div className="font-semibold text-gray-900 tabular-nums">{formatCurrency(client.totalBilled)}</div>
                    </div>
                    {client.outstanding > 0 && (
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Outstanding</div>
                        <div className="font-semibold text-amber-600 tabular-nums">{formatCurrency(client.outstanding)}</div>
                      </div>
                    )}
                    <Link
                      href={`/dashboard/new?client=${client.id}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors"
                    >
                      <Plus size={14} />
                      New Invoice
                    </Link>
                  </div>
                </div>

                {/* Recent invoices */}
                {client.invoices.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-gray-100">
                    <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Recent Invoices</div>
                    <div className="space-y-2">
                      {client.invoices.map(inv => {
                        const status = getInvoiceStatus(inv)
                        return (
                          <div key={inv.id} className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-indigo-600">{inv.invoice_number}</span>
                              <span className="text-sm text-gray-500">
                                {new Date(inv.issue_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-sm font-semibold text-gray-900 tabular-nums">{formatCurrency(inv.total)}</span>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                status === 'paid' ? 'bg-green-50 text-green-700' :
                                status === 'overdue' ? 'bg-red-50 text-red-700' :
                                status === 'sent' ? 'bg-blue-50 text-blue-700' :
                                'bg-gray-100 text-gray-600'
                              }`}>
                                {status}
                              </span>
                              <Link
                                href={`/dashboard/${inv.id}/edit`}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                              >
                                <ExternalLink size={14} />
                              </Link>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
