import Link from 'next/link'
import { CheckCircle, Zap, Send, DollarSign, ArrowRight, Star } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="font-semibold text-gray-900 text-lg">Henry</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900 transition-colors px-4 py-2">
              Sign in
            </Link>
            <Link href="/dashboard" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <Star size={14} className="fill-current" />
              Trusted by 500+ freelancers
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
              Professional invoices.{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Sent in seconds.
              </span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed">
              Create beautiful, professional invoices with a live preview. Send a link to your client,
              they pay — you get notified. Simple as that.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-all font-semibold text-lg shadow-lg shadow-indigo-200 hover:shadow-indigo-300">
                Start invoicing free
                <ArrowRight size={20} />
              </Link>
              <Link href="/invoice/inv-2" className="w-full sm:w-auto flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all font-medium text-lg">
                See a sample invoice
              </Link>
            </div>
          </div>

          {/* Invoice mockup */}
          <div className="mt-20 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden">
              {/* Mockup header bar */}
              <div className="bg-gray-50 border-b border-gray-100 px-6 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="flex-1 mx-4 bg-white rounded-md px-3 py-1 text-xs text-gray-400 border border-gray-200">
                  henry-invoices.vercel.app/invoice/INV-002
                </div>
              </div>
              {/* Invoice preview */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center mb-3">
                      <span className="text-white font-bold">A</span>
                    </div>
                    <div className="font-semibold text-gray-900">AJ Design Studio</div>
                    <div className="text-sm text-gray-500">alex@ajdesign.co</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Invoice</div>
                    <div className="text-2xl font-bold text-gray-900">INV-002</div>
                    <div className="mt-2 inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span>
                      Sent
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-100">
                  <div>
                    <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Billed to</div>
                    <div className="font-medium text-gray-900">Marcus Williams</div>
                    <div className="text-sm text-gray-500">Lighthouse Media</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Due date</div>
                    <div className="font-medium text-gray-900">March 1, 2026</div>
                    <div className="text-sm text-indigo-600">Due in 8 days</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {[
                    ['Website Redesign — Homepage', '$1,800.00'],
                    ['Interior Pages (4 × $450)', '$1,800.00'],
                    ['Mobile Responsive', '$600.00'],
                  ].map(([desc, amount]) => (
                    <div key={desc} className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-700">{desc}</span>
                      <span className="text-sm font-medium text-gray-900 tabular-nums">{amount}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span><span className="tabular-nums">$4,600.00</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Discount (10%)</span><span className="tabular-nums text-green-600">−$460.00</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Tax (8.5%)</span><span className="tabular-nums">$351.90</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t border-gray-100">
                    <span>Total</span><span className="tabular-nums">$4,491.90</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to get paid
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              From creating the invoice to collecting payment — Henry handles every step.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="text-indigo-600" size={24} />,
                title: 'Create',
                desc: 'Two-column builder with live preview. Add line items, discounts, taxes — your invoice updates in real time.',
                bg: 'bg-indigo-50',
              },
              {
                icon: <Send className="text-violet-600" size={24} />,
                title: 'Send',
                desc: 'Copy a shareable link with one click. Your client gets a beautiful, professional invoice they can view on any device.',
                bg: 'bg-violet-50',
              },
              {
                icon: <DollarSign className="text-green-600" size={24} />,
                title: 'Get Paid',
                desc: 'Clients can download PDF invoices and mark them as paid. Track outstanding and overdue invoices from your dashboard.',
                bg: 'bg-green-50',
              },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all">
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-6`}>
                  {f.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Feature list */}
          <div className="mt-16 grid md:grid-cols-2 gap-4">
            {[
              'Live invoice preview as you type',
              'Dynamic line items with auto-totals',
              'Percentage or flat discounts',
              'Configurable tax rates',
              'Client management & reuse',
              'Business profile & branding',
              'Status tracking: Draft → Sent → Paid',
              'Print-ready PDF download',
              'Overdue detection & status banners',
              'Dashboard with financial summary',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100">
                <CheckCircle size={18} className="text-indigo-600 shrink-0" />
                <span className="text-gray-700">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Simple pricing</h2>
          <p className="text-lg text-gray-500 mb-12">One plan. Everything included. No surprises.</p>

          <div className="max-w-sm mx-auto">
            <div className="bg-gray-900 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="text-sm font-medium text-indigo-400 mb-4 uppercase tracking-wider">Pro Plan</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold">$9</span>
                <span className="text-gray-400">/month</span>
              </div>
              <p className="text-gray-400 mb-8">Everything you need, nothing you don&apos;t.</p>
              <ul className="space-y-3 mb-8 text-left">
                {['Unlimited invoices', 'Unlimited clients', 'Live preview builder', 'PDF download', 'Client-facing view', 'Dashboard analytics'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-indigo-400 shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="block w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-500 transition-colors text-center">
                Start free trial
              </Link>
            </div>
            <p className="text-sm text-gray-400 mt-4">No credit card required. Cancel anytime.</p>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 text-center">
            {[
              { label: 'Freelancers', stat: '500+' },
              { label: 'Invoices created', stat: '12,400+' },
              { label: 'Avg. time to create', stat: '< 2 min' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-gray-900">{s.stat}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to get paid faster?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Join hundreds of freelancers who invoice with Henry.
          </p>
          <Link href="/dashboard" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-500 transition-all font-semibold text-lg">
            Get started free
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="font-semibold text-gray-900">Henry</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 Henry Invoices. Professional invoicing for freelancers.</p>
        </div>
      </footer>
    </div>
  )
}
