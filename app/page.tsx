import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Henry</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block"></span>
          0% platform fees. Always.
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Sell digital products.
          <br />
          <span className="text-indigo-600">Keep 100%.</span>
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Upload your files, set your price, and start selling instantly. No
          transaction fees. Gumroad takes 10%, Payhip takes 5% — Henry takes
          nothing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
          >
            Start selling for free
          </Link>
          <Link
            href="#pricing"
            className="text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            View pricing
          </Link>
        </div>

        {/* Comparison */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
          <div className="bg-red-50 rounded-xl p-4">
            <div className="text-2xl font-bold text-red-500">10%</div>
            <div className="text-xs text-red-400 mt-1">Gumroad fee</div>
          </div>
          <div className="bg-orange-50 rounded-xl p-4">
            <div className="text-2xl font-bold text-orange-500">5%</div>
            <div className="text-xs text-orange-400 mt-1">Payhip fee</div>
          </div>
          <div className="bg-emerald-50 rounded-xl p-4">
            <div className="text-2xl font-bold text-emerald-600">0%</div>
            <div className="text-xs text-emerald-600 mt-1 font-semibold">Henry fee</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Everything you need to sell digital products
          </h2>
          <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">
            A simple, powerful platform for creators who want to keep what they earn.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "📁", title: "Upload any file type", desc: "PDFs, ZIPs, videos, templates, software — if you can upload it, you can sell it." },
              { icon: "💳", title: "Stripe-powered payments", desc: "Fast, secure checkout via Stripe. Buyers pay with any card. You get paid directly." },
              { icon: "🔒", title: "Secure download links", desc: "Expiring, token-based download URLs. Each purchase gets a unique link valid for 24 hours." },
              { icon: "📊", title: "Sales analytics", desc: "Track revenue, top products, and download counts in your clean dashboard." },
              { icon: "🔗", title: "Public product pages", desc: "Beautiful product pages with cover images and buy buttons. Share your link anywhere." },
              { icon: "🆓", title: "Free products supported", desc: "Offer free downloads to grow your audience, then upsell premium products." },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Simple, honest pricing</h2>
          <p className="text-gray-500 text-center mb-16">One flat fee. No percentage cuts. No surprises.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Free</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$0</div>
              <div className="text-gray-400 text-sm mb-8">forever</div>
              <ul className="space-y-3 mb-8">
                {["Up to 3 products", "Stripe payments", "Secure download links", "Basic analytics"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                Get started free
              </Link>
            </div>

            {/* Pro */}
            <div className="border-2 border-indigo-600 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">MOST POPULAR</span>
              </div>
              <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-4">Pro</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$9</div>
              <div className="text-gray-400 text-sm mb-8">per month</div>
              <ul className="space-y-3 mb-8">
                {["Unlimited products", "Stripe payments", "Secure download links", "Advanced analytics", "API access", "Priority support"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                Start Pro
              </Link>
            </div>

            {/* Growth */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Growth</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">$29</div>
              <div className="text-gray-400 text-sm mb-8">per month</div>
              <ul className="space-y-3 mb-8">
                {["Everything in Pro", "Custom domain", "Sales analytics dashboard", "Bulk download management", "Priority support", "Early access to features"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                Start Growth
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="font-semibold text-gray-900">Henry Downloads</span>
          </div>
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Henry Downloads. Keep 100% of every sale.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/login" className="hover:text-gray-600">Log in</Link>
            <Link href="/signup" className="hover:text-gray-600">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
