export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const demoInvoices = [
  { id: 'inv_1', invoice_number: 'INV-001', client_name: 'Acme Corp', total: 1500.00, status: 'paid', issue_date: '2026-01-15', due_date: '2026-02-15' },
  { id: 'inv_2', invoice_number: 'INV-002', client_name: 'Globex Inc', total: 3200.00, status: 'sent', issue_date: '2026-02-01', due_date: '2026-03-01' },
  { id: 'inv_3', invoice_number: 'INV-003', client_name: 'Initech', total: 850.00, status: 'draft', issue_date: '2026-02-10', due_date: '2026-03-10' },
]

function getClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  return url && key ? createClient(url, key) : null
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  const sb = getClient()
  if (!sb) {
    let data = demoInvoices
    if (status) data = data.filter(i => i.status === status)
    return NextResponse.json({ data: data.slice(offset, offset + limit), total: data.length, demo: true })
  }

  let query = sb.from('invoices').select('*', { count: 'exact' }).order('created_at', { ascending: false }).range(offset, offset + limit - 1)
  if (status) query = query.eq('status', status)
  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data, total: count })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { client_name, client_email, line_items, due_date, notes } = body
  if (!client_name) return NextResponse.json({ error: 'client_name is required' }, { status: 400 })

  const sb = getClient()
  if (!sb) {
    const newInvoice = { id: `inv_${Date.now()}`, invoice_number: `INV-${Math.floor(Math.random()*9000+1000)}`, client_name, client_email: client_email || null, line_items: line_items || [], due_date: due_date || null, notes: notes || null, status: 'draft', total: (line_items || []).reduce((s: number, i: { total?: number }) => s + (i.total || 0), 0), issue_date: new Date().toISOString().slice(0, 10), created_at: new Date().toISOString(), demo: true }
    return NextResponse.json({ data: newInvoice }, { status: 201 })
  }

  const { data, error } = await sb.from('invoices').insert({ client_name, client_email, line_items, due_date, notes, status: 'draft', issue_date: new Date().toISOString().slice(0, 10) }).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data }, { status: 201 })
}
