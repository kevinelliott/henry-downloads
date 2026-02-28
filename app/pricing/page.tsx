export default function PricingPage() {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      desc: 'For freelancers getting started',
      features: ['3 clients', '5 invoices per month', 'PDF download', 'Public invoice link', 'Basic templates'],
      cta: 'Get started free',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: 'per month',
      desc: 'For active freelancers & consultants',
      features: ['Unlimited clients', 'Unlimited invoices', 'Recurring invoices', 'Payment tracking', 'Custom branding', 'Payment reminders', 'Priority support'],
      cta: 'Start Pro',
      highlight: true,
    },
    {
      name: 'Business',
      price: '$19',
      period: 'per month',
      desc: 'For teams and agencies',
      features: ['Everything in Pro', 'Multi-currency invoicing', 'Team member access', 'Custom branding', 'REST API + MCP server', 'Advanced analytics', 'White-glove onboarding'],
      cta: 'Start Business',
      highlight: false,
    },
  ]

  const competitors = [
    { name: 'Henry Invoices', free: '✓ (ad-free)', pro: '$9/mo', business: '$19/mo', api: '✓', recurring: '✓', multicurrency: '✓', highlight: true },
    { name: 'FreshBooks', free: '✗', pro: '$17/mo', business: '$55/mo', api: '✓', recurring: '✓', multicurrency: '✓', highlight: false },
    { name: 'Wave', free: '✓ (ads)', pro: '$16/mo', business: 'N/A', api: '✗', recurring: '✓', multicurrency: '✗', highlight: false },
    { name: 'Bonsai', free: '✗', pro: '$17/mo', business: '$32/mo', api: '✓', recurring: '✓', multicurrency: '✗', highlight: false },
    { name: 'Zoho Invoice', free: '✓ (limited)', pro: '$15/mo', business: '$40/mo', api: '✓', recurring: '✓', multicurrency: '✓', highlight: false },
  ]

  const faqs = [
    { q: 'Is the free tier really free?', a: 'Yes. No credit card required, no ads, no feature crippling. Free means free.' },
    { q: 'Can I upgrade or downgrade at any time?', a: 'Absolutely. Your plan changes immediately and you\'re billed pro-rata.' },
    { q: 'What payment methods do you accept?', a: 'Visa, Mastercard, American Express, and PayPal via Stripe.' },
    { q: 'Do you offer annual billing?', a: 'Yes — pay annually and get 2 months free (Pro: $90/yr, Business: $190/yr).' },
    { q: 'Is my data safe?', a: 'All data is encrypted at rest and in transit. We never sell your data.' },
    { q: 'Can I use the API on the free plan?', a: 'The REST API and MCP server require the Business plan.' },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Pricing</span>
          <h1 className="mt-3 text-4xl font-bold text-white">Simple, honest pricing</h1>
          <p className="mt-4 text-lg text-gray-400">Half the price of FreshBooks. Better than Wave (no ads). No surprises.</p>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {tiers.map(tier => (
            <div key={tier.name} className={`relative rounded-2xl p-8 flex flex-col ${tier.highlight ? 'bg-indigo-950 border-2 border-indigo-500' : 'bg-gray-900 border border-gray-800'}`}>
              {tier.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-4 py-1 rounded-full">Most popular</div>}
              <div>
                <h2 className="text-lg font-semibold text-white">{tier.name}</h2>
                <p className="text-sm text-gray-400 mt-1">{tier.desc}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  <span className="text-gray-400 mb-1 text-sm">/{tier.period}</span>
                </div>
              </div>
              <ul className="mt-6 space-y-2 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-indigo-400 mt-0.5">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`mt-8 block text-center rounded-xl py-3 font-semibold text-sm transition-colors ${tier.highlight ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-100'}`}>
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Competitor table */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">How we compare</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-900 border-b border-gray-800">
                  <th className="text-left px-5 py-4 text-gray-400 font-medium">Product</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">Free tier</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">Pro</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">Business</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">API</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">Recurring</th>
                  <th className="px-4 py-4 text-gray-400 font-medium">Multi-currency</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c, i) => (
                  <tr key={c.name} className={`border-b border-gray-800 last:border-0 ${c.highlight ? 'bg-indigo-950/40' : i % 2 === 0 ? 'bg-gray-950' : 'bg-gray-900/50'}`}>
                    <td className="px-5 py-4 font-semibold text-white">{c.highlight && <span className="text-indigo-400">★ </span>}{c.name}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.free}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.pro}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.business}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.api}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.recurring}</td>
                    <td className="px-4 py-4 text-center text-gray-300">{c.multicurrency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 text-center">Competitor prices as of February 2026. FreshBooks Lite $17/mo, Wave free with ads, Bonsai Essential $17/mo, Zoho Invoice free (limited to 1 user).</p>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently asked questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map(faq => (
              <div key={faq.q} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
