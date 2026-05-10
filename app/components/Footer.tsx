export default function Footer() {
  const sections = [
    { label: 'Introduction', href: '#introduction' },
    { label: 'Basic Concepts', href: '#concepts' },
    { label: 'Interactive Cash Book', href: '#cashbook' },
    { label: 'Profit & Loss Calculator', href: '#profit-loss' },
    { label: 'Stock Control Tracker', href: '#stock' },
    { label: 'Knowledge Quiz', href: '#quiz' },
  ];

  const glossary = [
    { term: 'Bookkeeping', def: 'Recording all financial transactions' },
    { term: 'Income', def: 'Money received (sales, fees, donations)' },
    { term: 'Expenses', def: 'Money spent (stock, wages, transport)' },
    { term: 'Cash Book', def: 'Record of money in and money out' },
    { term: 'Receipt', def: 'Written proof that money was received' },
    { term: 'Profit', def: 'Income minus expenses (positive result)' },
    { term: 'Loss', def: 'When expenses exceed income' },
    { term: 'Stock', def: 'Goods held for sale by the institution' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="font-bold text-white">Tsholotsho Bookkeeping</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              A free educational resource teaching practical bookkeeping skills for schools,
              tuckshops, and community projects in Tsholotsho and beyond.
            </p>
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Free · Educational · Practical
            </div>
          </div>

          {/* Modules */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Learning Modules</h3>
            <ul className="space-y-2">
              {sections.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className="text-slate-400 hover:text-green-400 transition-colors text-sm"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Glossary */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Glossary</h3>
            <ul className="space-y-2">
              {glossary.map((g) => (
                <li key={g.term} className="text-sm">
                  <span className="text-green-400 font-semibold">{g.term}:</span>{' '}
                  <span className="text-slate-400">{g.def}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Key reminder */}
        <div className="border border-green-800 bg-green-900/30 rounded-2xl p-6 mb-10">
          <h3 className="text-green-400 font-bold mb-3 flex items-center gap-2">
            <span>📌</span> Remember These Golden Rules
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Record every transaction daily — never delay',
              'Issue a receipt for every payment received',
              'File all payment receipts in date order',
              'Count your stock at the end of every week',
            ].map((rule, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-green-500 font-bold text-sm mt-0.5">{i + 1}.</span>
                <p className="text-slate-300 text-sm leading-relaxed">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsor */}
        <div className="border-t border-slate-800 pt-8 mb-6 flex flex-col items-center gap-2 text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest">Proudly sponsored by</p>
          <a
            href="https://launchcraft.co.za/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-green-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent hover:from-green-300 hover:to-teal-300 transition-all duration-300"
          >
            LaunchCraft
          </a>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © 2026 Bookkeeping at Tsholotsho Institutions. Educational resource for community empowerment.
          </p>
          <a
            href="#"
            className="text-slate-500 hover:text-green-400 transition-colors text-sm flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
