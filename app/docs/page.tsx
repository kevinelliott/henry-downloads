export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Documentation</span>
          <h1 className="mt-3 text-4xl font-bold text-white">Henry Invoices API</h1>
          <p className="mt-4 text-lg text-gray-400">Send professional invoices, track payments, and automate your billing workflow.</p>
        </div>

        {/* Quick Start */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">Quick Start</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
            <p className="text-gray-400">Base URL: <code className="text-indigo-300 bg-gray-800 px-2 py-0.5 rounded">https://henry-invoices.vercel.app/api/v1</code></p>
            <p className="text-gray-400">Authentication: Include your API key in the <code className="text-indigo-300 bg-gray-800 px-2 py-0.5 rounded">Authorization: Bearer &lt;key&gt;</code> header.</p>
          </div>
        </section>

        {/* Endpoints */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-6">REST API Endpoints</h2>
          <div className="space-y-4">
            {[
              { method: 'GET', path: '/invoices', desc: 'List all invoices. Query params: status, limit, offset.' },
              { method: 'POST', path: '/invoices', desc: 'Create a new invoice. Body: client_name, client_email, line_items[], due_date, notes.' },
              { method: 'GET', path: '/invoices/:id', desc: 'Retrieve a single invoice by ID.' },
              { method: 'DELETE', path: '/invoices/:id', desc: 'Delete an invoice by ID.' },
            ].map(e => (
              <div key={e.path + e.method} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex gap-4 items-start">
                <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded ${e.method === 'GET' ? 'bg-emerald-900 text-emerald-300' : e.method === 'POST' ? 'bg-blue-900 text-blue-300' : 'bg-red-900 text-red-300'}`}>{e.method}</span>
                <div>
                  <code className="text-indigo-300 font-mono">/api/v1{e.path}</code>
                  <p className="mt-1 text-sm text-gray-400">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MCP */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">MCP Server</h2>
          <p className="text-gray-400 mb-4">Henry Invoices exposes a stateless Model Context Protocol server at <code className="text-indigo-300 bg-gray-800 px-2 py-0.5 rounded">/api/mcp</code> — connect it to Claude, Cursor, or any MCP-compatible AI agent.</p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-3">Add to your MCP config:</p>
            <pre className="text-sm text-gray-300 overflow-x-auto">{`{
  "mcpServers": {
    "henry-invoices": {
      "url": "https://henry-invoices.vercel.app/api/mcp"
    }
  }
}`}</pre>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['list_invoices', 'get_invoice', 'create_invoice', 'get_invoice_summary', 'mark_invoice_paid'].map(tool => (
              <div key={tool} className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3">
                <code className="text-indigo-300 text-sm">{tool}</code>
              </div>
            ))}
          </div>
        </section>

        {/* Code example */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-4">Example: Create an Invoice</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <pre className="text-sm text-gray-300 overflow-x-auto">{`curl -X POST https://henry-invoices.vercel.app/api/v1/invoices \\
  -H "Content-Type: application/json" \\
  -d '{
    "client_name": "Acme Corp",
    "client_email": "billing@acme.com",
    "due_date": "2026-03-15",
    "line_items": [
      { "description": "Web design", "quantity": 1, "unitPrice": 2500, "total": 2500 }
    ]
  }'`}</pre>
          </div>
        </section>

        {/* Response format */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Response Format</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <pre className="text-sm text-gray-300 overflow-x-auto">{`{
  "data": {
    "id": "inv_abc123",
    "invoice_number": "INV-0042",
    "client_name": "Acme Corp",
    "status": "draft",
    "total": 2500.00,
    "issue_date": "2026-02-21",
    "due_date": "2026-03-15"
  }
}`}</pre>
          </div>
        </section>
      </div>
    </div>
  )
}
