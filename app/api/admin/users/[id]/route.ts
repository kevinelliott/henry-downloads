import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
export const dynamic = 'force-dynamic'

function checkAuth(req: Request) {
  const key = req.headers.get('X-Admin-Key') || req.headers.get('x-admin-key')
  const expected = process.env.ADMIN_API_KEY || ''
  if (!expected) return true
  return key === expected
}

function getSb() {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const k = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  return u && k ? createClient(u, k) : null
}

export async function GET(req: Request, { params }: { params: { id: string } }) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const sb = getSb()
  if (!sb) {
    return NextResponse.json({
      demo: true,
      id: params.id,
      email: 'freelancer@example.com',
      created_at: new Date().toISOString(),
      plan: 'pro',
    })
  }

  try {
    const { data, error } = await sb.from('users').select('*').eq('id', params.id).single()
    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ demo: false, ...data })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const sb = getSb()
  if (!sb) return NextResponse.json({ demo: true, updated: true, id: params.id })

  try {
    const body = await req.json()
    const { data, error } = await sb.from('users').update(body).eq('id', params.id).select().single()
    if (error) throw error
    return NextResponse.json({ demo: false, ...data })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const sb = getSb()
  if (!sb) return NextResponse.json({ demo: true, deleted: true, id: params.id })

  try {
    const { error } = await sb.from('users').delete().eq('id', params.id)
    if (error) throw error
    return NextResponse.json({ demo: false, deleted: true, id: params.id })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
