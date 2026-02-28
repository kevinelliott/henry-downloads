"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase"
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  Plus,
  LogOut,
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/login")
  }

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

        {/* New Product button */}
        <div className="px-4 py-4">
          <Link
            href="/dashboard/products/new"
            className="flex items-center gap-2 w-full bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-500 transition-colors font-medium text-sm"
          >
            <Plus size={16} />
            New Product
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pb-4">
          <div className="space-y-0.5">
            {navItems.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href)
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-indigo-600/20 text-indigo-400"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-600/30 flex items-center justify-center shrink-0">
              <span className="text-emerald-400 font-semibold text-sm">$</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-gray-500">Seller dashboard</div>
              <div className="text-xs text-emerald-400 font-medium">Keep 100%</div>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-gray-400 transition-colors"
              title="Sign out"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
