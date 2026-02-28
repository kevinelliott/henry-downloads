export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { demoBusiness } from '@/lib/demo-data'

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  if (!supabaseUrl) {
    return NextResponse.json({ business: demoBusiness })
  }

  const { data, error } = await supabase.from('businesses').select('*').limit(1).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json({ business: data })
}

export async function PATCH(request: NextRequest) {
  const body = await request.json()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  if (!supabaseUrl) {
    return NextResponse.json({ business: { ...demoBusiness, ...body } })
  }

  const { data, error } = await supabase.from('businesses').update(body).eq('id', body.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ business: data })
}
