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

const DEMO_USERS = Array.from({ length: 10 }, (_, i) => ({
  id: `demo-user-${i + 1}`,
  email: `freelancer${i + 1}@example.com`,
  created_at: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000).toISOString(),
  plan: i < 4 ? 'pro' : i < 7 ? 'basic' : 'free',
}))

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = (page - 1) * limit

  const sb = getSb()
  if (!sb) {
    return NextResponse.json({ demo: true, page, limit, total: 67, users: DEMO_USERS })
  }

  try {
    const { data, count, error } = await sb
      .from('users')
      .select('id, email, created_at, plan', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error
    return NextResponse.json({ demo: false, page, limit, total: count ?? 0, users: data ?? [] })
  } catch {
    return NextResponse.json({ demo: true, page, limit, total: 67, users: DEMO_USERS })
  }
}
