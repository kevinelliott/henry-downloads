import './features.css'

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Features</span>
          <h1 className="mt-3 text-4xl font-bold text-white">Everything you need to get paid</h1>
          <p className="mt-4 text-lg text-gray-400">Beautiful invoices. Zero friction. Actually free.</p>
        </div>

        <div className="bento-grid">
          {/* Large card - Invoice builder */}
          <div className="bento-card bento-large animate-fade-up">
            <div className="bento-icon">📄</div>
            <h3 className="bento-title">Live Invoice Builder</h3>
            <p className="bento-desc">Real-time preview as you type. Add line items, discounts, and tax in seconds. Looks perfect every time.</p>
            <div className="bento-preview invoice-preview">
              <div className="inv-row"><span className="inv-label">Web Design</span><span className="inv-val">$2,500</span></div>
              <div className="inv-row"><span className="inv-label">SEO Audit</span><span className="inv-val">$800</span></div>
              <div className="inv-row inv-total"><span>Total</span><span>$3,300</span></div>
            </div>
          </div>

          {/* PDF download */}
          <div className="bento-card animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="bento-icon">⬇️</div>
            <h3 className="bento-title">PDF Download</h3>
            <p className="bento-desc">One-click PDF export. Send directly or download for your records.</p>
            <div className="pulse-bar">
              <div className="pulse-fill"></div>
            </div>
          </div>

          {/* Status tracking */}
          <div className="bento-card animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="bento-icon">📊</div>
            <h3 className="bento-title">Payment Tracking</h3>
            <p className="bento-desc">Know exactly which invoices are draft, sent, paid, or overdue.</p>
            <div className="status-pills">
              <span className="pill pill-draft">Draft</span>
              <span className="pill pill-sent">Sent</span>
              <span className="pill pill-paid">Paid</span>
              <span className="pill pill-overdue">Overdue</span>
            </div>
          </div>

          {/* Recurring */}
          <div className="bento-card animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="bento-icon">🔄</div>
            <h3 className="bento-title">Recurring Invoices</h3>
            <p className="bento-desc">Set it once. Bill monthly, quarterly, or annually without lifting a finger.</p>
            <div className="recurring-ring">
              <div className="ring ring-1"></div>
              <div className="ring ring-2"></div>
              <div className="ring ring-3"></div>
            </div>
          </div>

          {/* Multi-currency wide */}
          <div className="bento-card bento-wide animate-fade-up" style={{ animationDelay: '0.25s' }}>
            <div className="bento-icon">🌍</div>
            <h3 className="bento-title">Multi-Currency</h3>
            <p className="bento-desc">Invoice clients in USD, EUR, GBP, CAD, AUD, and more. Exchange rates updated daily.</p>
            <div className="currency-scroll">
              {['USD $', 'EUR €', 'GBP £', 'CAD $', 'AUD $', 'JPY ¥', 'CHF ₣', 'USD $', 'EUR €', 'GBP £'].map((c, i) => (
                <span key={i} className="currency-chip">{c}</span>
              ))}
            </div>
          </div>

          {/* Custom branding */}
          <div className="bento-card animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="bento-icon">🎨</div>
            <h3 className="bento-title">Custom Branding</h3>
            <p className="bento-desc">Add your logo, brand colors, and footer. Your invoice, your identity.</p>
            <div className="color-swatches">
              {['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'].map(c => (
                <span key={c} className="swatch" style={{ background: c }}></span>
              ))}
            </div>
          </div>

          {/* API + MCP */}
          <div className="bento-card animate-fade-up" style={{ animationDelay: '0.35s' }}>
            <div className="bento-icon">🔌</div>
            <h3 className="bento-title">API & MCP</h3>
            <p className="bento-desc">REST API and Model Context Protocol server. Automate invoices from Claude, Cursor, or any AI agent.</p>
            <code className="api-chip">GET /api/v1/invoices</code>
          </div>
        </div>
      </div>
    </div>
  )
}
