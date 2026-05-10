export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-teal-800 pt-16">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-teal-400 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-400 rounded-full opacity-10 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: text content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-green-200 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
              Free Educational Resource
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
              Bookkeeping at{' '}
              <span className="text-green-300">Tsholotsho</span>{' '}
              Institutions
            </h1>

            <p className="text-lg text-green-100 leading-relaxed mb-8">
              Master the essentials of financial record-keeping for schools, tuckshops,
              and community projects. Learn to track income, manage expenses, and make
              better decisions with practical, hands-on tools.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { value: '6', label: 'Learning Modules' },
                { value: '5+', label: 'Interactive Tools' },
                { value: '8', label: 'Quiz Questions' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-sm text-green-200 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#introduction"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-6 py-3.5 rounded-xl hover:bg-green-50 transition-colors shadow-lg text-sm sm:text-base"
              >
                Start Learning
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#quiz"
                className="inline-flex items-center gap-2 bg-white/10 border-2 border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors text-sm sm:text-base"
              >
                Test Your Knowledge
              </a>
            </div>
          </div>

          {/* Right: cash book preview card */}
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 w-full max-w-sm shadow-2xl">
              <div className="flex items-center gap-2 text-white text-sm font-semibold mb-5 pb-3 border-b border-white/20">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Live Cash Book Example
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-green-300 text-xs uppercase tracking-wide">
                    <th className="text-left pb-3">Date</th>
                    <th className="text-left pb-3">Details</th>
                    <th className="text-right pb-3">In ($)</th>
                    <th className="text-right pb-3">Out ($)</th>
                  </tr>
                </thead>
                <tbody className="text-white">
                  {[
                    { date: '01/04', detail: 'Sales', in: '50', out: '' },
                    { date: '02/04', detail: 'Stock', in: '', out: '30' },
                    { date: '03/04', detail: 'Fees', in: '120', out: '' },
                    { date: '04/04', detail: 'Wages', in: '', out: '80' },
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-white/10">
                      <td className="py-2.5 text-green-200 text-xs">{row.date}</td>
                      <td className="py-2.5 font-medium">{row.detail}</td>
                      <td className="py-2.5 text-right text-green-300 font-semibold">{row.in}</td>
                      <td className="py-2.5 text-right text-red-300 font-semibold">{row.out}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-green-200">Total In</span>
                  <span className="text-green-300 font-semibold">$170.00</span>
                </div>
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-green-200">Total Out</span>
                  <span className="text-red-300 font-semibold">$110.00</span>
                </div>
                <div className="flex justify-between text-base bg-white/10 rounded-xl px-4 py-2.5">
                  <span className="text-green-200 font-semibold">Net Balance</span>
                  <span className="text-white font-black">$60.00</span>
                </div>
              </div>

              {/* Mini lesson label */}
              <p className="text-center text-xs text-green-300 mt-4">
                Income − Expenses = Profit/Loss
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-green-300">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll to learn</span>
        <div className="w-5 h-8 border-2 border-green-400/60 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-green-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
