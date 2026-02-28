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

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const sb = getSb()
  let stats = {
    users: 67,
    activeSubscriptions: 38,
    estimatedMrr: 38 * 14,
    appSpecific: {
      clientsTotal: 312,
      invoicesThisMonth: 89,
      totalOutstanding: 48200,
      avgInvoiceValue: 542,
      overdueCount: 14,
    },
  }
  let demo = true

  if (sb) {
    try {
      const [usersRes, subsRes] = await Promise.all([
        sb.from('users').select('id', { count: 'exact', head: true }),
        sb.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
      ])
      const users = usersRes.count ?? stats.users
      const activeSubs = subsRes.count ?? stats.activeSubscriptions
      stats = { ...stats, users, activeSubscriptions: activeSubs, estimatedMrr: activeSubs * 14 }
      demo = false
    } catch {
      // fall through to demo
    }
  }

  return NextResponse.json({
    app: 'henry-invoices',
    demo,
    stats,
    endpoints: [
      'GET /api/admin',
      'GET /api/admin/stats',
      'GET /api/admin/users',
      'GET /api/admin/users/[id]',
      'PATCH /api/admin/users/[id]',
      'DELETE /api/admin/users/[id]',
      'GET /api/admin/subscriptions',
      'GET /api/admin/subscriptions/[id]',
      'PATCH /api/admin/subscriptions/[id]',
      'GET /api/admin/mcp-usage',
    ],
  })
}
