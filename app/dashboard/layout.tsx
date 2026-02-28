'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  Plus,
  LogOut,
} from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/clients', label: 'Clients', icon: Users },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-[#f8f8f8] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f0f0f] flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="font-semibold text-white text-lg">Henry</span>
          </Link>
        </div>

        {/* New Invoice button */}
        <div className="px-4 py-4">
          <Link
            href="/dashboard/new"
            className="flex items-center gap-2 w-full bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-500 transition-colors font-medium text-sm"
          >
            <Plus size={16} />
            New Invoice
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pb-4">
          <div className="space-y-0.5">
            {navItems.map((item) => {
              const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href)
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-white/5">
            <div className="px-3 mb-3">
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wider">Recent Invoices</p>
            </div>
            <div className="space-y-0.5">
              {[
                { num: 'INV-003', client: 'Elena Rodriguez', id: 'inv-3' },
                { num: 'INV-002', client: 'Marcus Williams', id: 'inv-2' },
                { num: 'INV-001', client: 'Sarah Chen', id: 'inv-1' },
              ].map((inv) => (
                <Link
                  key={inv.id}
                  href={`/dashboard/${inv.id}/edit`}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all"
                >
                  <FileText size={14} />
                  <div className="min-w-0">
                    <div className="font-medium text-gray-400">{inv.num}</div>
                    <div className="truncate text-gray-600">{inv.client}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600/30 flex items-center justify-center shrink-0">
              <span className="text-indigo-400 font-semibold text-sm">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Alex Johnson</div>
              <div className="text-xs text-gray-500 truncate">alex@ajdesign.co</div>
            </div>
            <button className="text-gray-600 hover:text-gray-400 transition-colors">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
