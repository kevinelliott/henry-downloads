export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { demoInvoices } from '@/lib/demo-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  if (!supabaseUrl) {
    let invoices = demoInvoices
    if (status && status !== 'all') {
      invoices = invoices.filter(inv => inv.status === status)
    }
    return NextResponse.json({ invoices })
  }

  const query = supabase.from('invoices').select('*').order('created_at', { ascending: false })
  if (status && status !== 'all') {
    query.eq('status', status)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ invoices: data })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  if (!supabaseUrl) {
    return NextResponse.json({ invoice: { ...body, id: 'new-' + Date.now() } })
  }

  const { data, error } = await supabase.from('invoices').insert(body).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ invoice: data })
}
