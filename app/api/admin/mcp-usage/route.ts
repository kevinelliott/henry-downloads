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

const DEMO_TOP_TOOLS = [
  { tool: 'list_invoices', calls: 620 },
  { tool: 'get_invoice', calls: 410 },
  { tool: 'create_invoice', calls: 380 },
  { tool: 'mark_paid', calls: 290 },
  { tool: 'get_outstanding_summary', calls: 140 },
]

const DEMO_RECENT = [
  { tool: 'list_invoices', user_id: 'demo-user-3', called_at: new Date(Date.now() - 60000).toISOString() },
  { tool: 'create_invoice', user_id: 'demo-user-7', called_at: new Date(Date.now() - 180000).toISOString() },
  { tool: 'mark_paid', user_id: 'demo-user-1', called_at: new Date(Date.now() - 300000).toISOString() },
]

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const sb = getSb()
  if (!sb) {
    return NextResponse.json({
      demo: true,
      total: 1840,
      topTools: DEMO_TOP_TOOLS,
      recentCalls: DEMO_RECENT,
    })
  }

  try {
    const { count } = await sb.from('mcp_usage').select('id', { count: 'exact', head: true })

    const { data: toolData } = await sb
      .from('mcp_usage')
      .select('tool')
      .order('created_at', { ascending: false })
      .limit(1000)

    const toolCounts: Record<string, number> = {}
    for (const row of toolData ?? []) {
      toolCounts[row.tool] = (toolCounts[row.tool] || 0) + 1
    }
    const topTools = Object.entries(toolCounts)
      .map(([tool, calls]) => ({ tool, calls }))
      .sort((a, b) => b.calls - a.calls)
      .slice(0, 5)

    const { data: recentData } = await sb
      .from('mcp_usage')
      .select('tool, user_id, created_at')
      .order('created_at', { ascending: false })
      .limit(10)

    return NextResponse.json({
      demo: false,
      total: count ?? 0,
      topTools: topTools.length ? topTools : DEMO_TOP_TOOLS,
      recentCalls: recentData ?? [],
    })
  } catch {
    return NextResponse.json({
      demo: true,
      total: 1840,
      topTools: DEMO_TOP_TOOLS,
      recentCalls: DEMO_RECENT,
    })
  }
}
