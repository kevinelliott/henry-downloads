export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const TOOLS = [
  {
    name: 'list_invoices',
    description: 'List invoices with optional status filter',
    inputSchema: { type: 'object', properties: { status: { type: 'string', enum: ['draft', 'sent', 'paid', 'overdue'] }, limit: { type: 'number' } } }
  },
  {
    name: 'get_invoice',
    description: 'Get a single invoice by ID',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] }
  },
  {
    name: 'create_invoice',
    description: 'Create a new invoice',
    inputSchema: { type: 'object', properties: { client_name: { type: 'string' }, client_email: { type: 'string' }, line_items: { type: 'array' }, due_date: { type: 'string' }, notes: { type: 'string' } }, required: ['client_name'] }
  },
  {
    name: 'get_invoice_summary',
    description: 'Get summary stats: total revenue, outstanding, count by status',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'mark_invoice_paid',
    description: 'Mark an invoice as paid',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] }
  },
]

const demoInvoices = [
  { id: 'inv_1', invoice_number: 'INV-001', client_name: 'Acme Corp', total: 1500, status: 'paid' },
  { id: 'inv_2', invoice_number: 'INV-002', client_name: 'Globex Inc', total: 3200, status: 'sent' },
  { id: 'inv_3', invoice_number: 'INV-003', client_name: 'Initech', total: 850, status: 'draft' },
]

function getClient() {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  return u && k ? createClient(u, k) : null
}

export async function GET() {
  return NextResponse.json({ name: 'Henry Invoices MCP', version: '1.0.0', tools: TOOLS.map(t => t.name) })
}

export async function POST(req: Request) {
  try {
    const { method, id, params } = await req.json()

    if (method === 'initialize') {
      return NextResponse.json({ jsonrpc: '2.0', id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'henry-invoices', version: '1.0.0' } } })
    }

    if (method === 'tools/list') {
      return NextResponse.json({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
    }

    if (method === 'tools/call') {
      const { name, arguments: args } = params
      const sb = getClient()
      let result: unknown = { demo: true, message: 'Demo mode — connect Supabase for live data' }

      if (name === 'list_invoices') {
        if (sb) {
          let q = sb.from('invoices').select('*').order('created_at', { ascending: false }).limit(args?.limit || 50)
          if (args?.status) q = q.eq('status', args.status)
          const { data } = await q
          result = data || []
        } else {
          let data = demoInvoices
          if (args?.status) data = data.filter((i) => i.status === args.status)
          result = data
        }
      } else if (name === 'get_invoice') {
        if (sb) {
          const { data } = await sb.from('invoices').select('*').eq('id', args.id).single()
          result = data || { error: 'Not found' }
        } else {
          result = demoInvoices.find(i => i.id === args.id) || { error: 'Not found' }
        }
      } else if (name === 'create_invoice') {
        if (sb) {
          const { data } = await sb.from('invoices').insert({ ...args, status: 'draft', issue_date: new Date().toISOString().slice(0, 10) }).select().single()
          result = data
        } else {
          result = { id: `inv_${Date.now()}`, ...args, status: 'draft', demo: true }
        }
      } else if (name === 'get_invoice_summary') {
        if (sb) {
          const { data } = await sb.from('invoices').select('status,total')
          const invoices = data || []
          result = { total_revenue: invoices.filter((i: { status: string; total: number }) => i.status === 'paid').reduce((s: number, i: { total: number }) => s + i.total, 0), outstanding: invoices.filter((i: { status: string; total: number }) => i.status === 'sent').reduce((s: number, i: { total: number }) => s + i.total, 0), counts: invoices.reduce((acc: Record<string, number>, i: { status: string }) => { acc[i.status] = (acc[i.status] || 0) + 1; return acc }, {}) }
        } else {
          result = { total_revenue: 1500, outstanding: 3200, counts: { paid: 1, sent: 1, draft: 1 }, demo: true }
        }
      } else if (name === 'mark_invoice_paid') {
        if (sb) {
          const { data } = await sb.from('invoices').update({ status: 'paid', paid_at: new Date().toISOString() }).eq('id', args.id).select().single()
          result = data
        } else {
          result = { id: args.id, status: 'paid', demo: true }
        }
      }

      return NextResponse.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] } })
    }

    return NextResponse.json({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } })
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Unknown error'
    return NextResponse.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: msg } }, { status: 400 })
  }
}
