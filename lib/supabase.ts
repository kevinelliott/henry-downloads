import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type LineItem = {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export type Invoice = {
  id: string
  business_id: string
  client_id: string | null
  invoice_number: string
  client_name: string
  client_company: string | null
  client_email: string | null
  client_address: string | null
  line_items: LineItem[]
  discount_type: 'none' | 'percent' | 'flat'
  discount_value: number
  tax_rate: number
  subtotal: number
  discount_amount: number
  tax_amount: number
  total: number
  notes: string | null
  footer: string | null
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  issue_date: string
  due_date: string | null
  paid_at: string | null
  created_at: string
}

export type Client = {
  id: string
  business_id: string
  name: string
  company: string | null
  email: string | null
  address: string | null
  created_at: string
}

export type Business = {
  id: string
  owner_email: string
  name: string
  company: string | null
  address: string | null
  city: string | null
  country: string | null
  email: string | null
  phone: string | null
  payment_instructions: string | null
  invoice_prefix: string
  next_number: number
  default_tax_rate: number
  api_key: string | null
  created_at: string
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function getInvoiceStatus(invoice: Pick<Invoice, 'status' | 'due_date'>): 'draft' | 'sent' | 'paid' | 'overdue' {
  if (invoice.status === 'paid') return 'paid'
  if (invoice.status === 'draft') return 'draft'
  if (invoice.status === 'sent' && invoice.due_date) {
    const dueDate = new Date(invoice.due_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (dueDate < today) return 'overdue'
  }
  return invoice.status
}

export function getDaysUntilDue(dueDate: string): number {
  const due = new Date(dueDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = due.getTime() - today.getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
