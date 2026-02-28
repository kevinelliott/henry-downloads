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
  let demo = true
  let data = {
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
    mcpCalls: 1840,
  }

  if (sb) {
    try {
      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

      const [usersRes, subsRes, clientsRes, invoicesMonthRes, mcpRes] = await Promise.all([
        sb.from('users').select('id', { count: 'exact', head: true }),
        sb.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
        sb.from('clients').select('id', { count: 'exact', head: true }),
        sb.from('invoices').select('id', { count: 'exact', head: true }).gte('created_at', startOfMonth),
        sb.from('mcp_usage').select('id', { count: 'exact', head: true }),
      ])

      const [overdueRes, outstandingRes] = await Promise.all([
        sb.from('invoices').select('id', { count: 'exact', head: true }).eq('status', 'overdue'),
        sb.from('invoices').select('amount').eq('status', 'sent'),
      ])

      const users = usersRes.count ?? data.users
      const activeSubs = subsRes.count ?? data.activeSubscriptions
      const outstanding = outstandingRes.data?.reduce((s, r) => s + (r.amount || 0), 0) ?? data.appSpecific.totalOutstanding
      const invoiceCount = invoicesMonthRes.count ?? 1
      const avgVal = outstanding / Math.max(invoiceCount, 1)

      data = {
        users,
        activeSubscriptions: activeSubs,
        estimatedMrr: activeSubs * 14,
        appSpecific: {
          clientsTotal: clientsRes.count ?? data.appSpecific.clientsTotal,
          invoicesThisMonth: invoicesMonthRes.count ?? data.appSpecific.invoicesThisMonth,
          totalOutstanding: outstanding,
          avgInvoiceValue: Math.round(avgVal),
          overdueCount: overdueRes.count ?? data.appSpecific.overdueCount,
        },
        mcpCalls: mcpRes.count ?? data.mcpCalls,
      }
      demo = false
    } catch {
      // fall through to demo
    }
  }

  return NextResponse.json({ demo, ...data })
}
