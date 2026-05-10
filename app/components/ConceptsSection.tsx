const concepts = [
  {
    term: 'Income',
    definition: 'Money received by the institution',
    examples: ['Sales from tuckshop', 'School fees collected', 'Donations received', 'Grants from government'],
    color: 'green',
    icon: '💰',
  },
  {
    term: 'Expenses',
    definition: 'Money spent by the institution',
    examples: ['Buying stock or supplies', 'Paying transport costs', 'Employee wages', 'Utility bills'],
    color: 'red',
    icon: '📤',
  },
  {
    term: 'Cash Book',
    definition: 'The main financial record book',
    examples: ['Records all money coming in', 'Records all money going out', 'Shows running balance', 'Updated every transaction'],
    color: 'blue',
    icon: '📒',
  },
  {
    term: 'Receipts',
    definition: 'Proof of money received',
    examples: ['Issued when payment is collected', 'Shows date, amount, and reason', 'Kept by both parties', 'Used for verification'],
    color: 'amber',
    icon: '🧾',
  },
  {
    term: 'Payments',
    definition: 'Proof of money spent',
    examples: ['Keep all payment slips', 'Attach to expense records', 'Verify supplier invoices', 'File in date order'],
    color: 'purple',
    icon: '💳',
  },
  {
    term: 'Stock Control',
    definition: 'Tracking goods in and out',
    examples: ['Record goods bought (in)', 'Record goods sold (out)', 'Track remaining stock', 'Prevent stock theft'],
    color: 'teal',
    icon: '📦',
  },
];

const colorMap: Record<string, { bg: string; border: string; badge: string; text: string }> = {
  green: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-600', text: 'text-green-700' },
  red: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-600', text: 'text-red-700' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-600', text: 'text-blue-700' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-600', text: 'text-amber-700' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-600', text: 'text-purple-700' },
  teal: { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-600', text: 'text-teal-700' },
};

export default function ConceptsSection() {
  return (
    <section id="concepts" className="section-anchor py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 02</div>
          <div className="h-px flex-1 bg-teal-100" />
        </div>

        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Basic Bookkeeping Concepts
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            These are the six core concepts every bookkeeper must know. Master these and
            you will have a solid foundation for managing any institution's finances.
          </p>
        </div>

        {/* Concept cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {concepts.map((concept) => {
            const c = colorMap[concept.color];
            return (
              <div
                key={concept.term}
                className={`card-hover border-2 ${c.border} ${c.bg} rounded-2xl p-6`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${c.badge} text-white w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0`}>
                    {concept.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{concept.term}</h3>
                    <p className={`text-xs font-medium ${c.text}`}>{concept.definition}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {concept.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2 text-sm text-slate-600">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${c.text}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Profit vs Loss explainer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            Understanding Profit & Loss
          </h3>
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <div className="text-4xl font-black text-green-600 mb-2">PROFIT</div>
              <p className="text-sm text-slate-600 mb-4">When income is greater than expenses</p>
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <p className="text-sm font-mono text-slate-700">
                  Income <span className="text-green-600 font-bold">$500</span><br />
                  – Expenses <span className="text-red-500 font-bold">$320</span><br />
                  <span className="border-t border-slate-300 block mt-1 pt-1">
                    = Profit <span className="text-green-600 font-bold">$180</span>
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="text-5xl">⚖️</div>
              <div className="bg-slate-100 rounded-xl p-4 text-center">
                <p className="font-bold text-slate-800 text-sm">The Formula</p>
                <p className="text-slate-600 text-sm mt-1 font-mono">
                  Profit/Loss =<br />
                  <strong>Income − Expenses</strong>
                </p>
              </div>
              <p className="text-xs text-slate-500 text-center">
                Always calculate this at the end of each week or month
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <div className="text-4xl font-black text-red-500 mb-2">LOSS</div>
              <p className="text-sm text-slate-600 mb-4">When expenses are greater than income</p>
              <div className="bg-white rounded-lg p-3 border border-red-200">
                <p className="text-sm font-mono text-slate-700">
                  Income <span className="text-green-600 font-bold">$200</span><br />
                  – Expenses <span className="text-red-500 font-bold">$280</span><br />
                  <span className="border-t border-slate-300 block mt-1 pt-1">
                    = Loss <span className="text-red-500 font-bold">-$80</span>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
