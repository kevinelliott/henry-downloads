export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  return url && key ? createClient(url, key) : null
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const sb = getClient()
  if (!sb) return NextResponse.json({ data: { id: params.id, invoice_number: 'INV-001', client_name: 'Demo Client', total: 1500, status: 'paid', demo: true } })
  const { data, error } = await sb.from('invoices').select('*').eq('id', params.id).single()
  if (error) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ data })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const sb = getClient()
  if (!sb) return NextResponse.json({ success: true, demo: true })
  const { error } = await sb.from('invoices').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
