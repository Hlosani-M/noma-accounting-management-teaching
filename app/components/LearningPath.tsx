const modules = [
  {
    number: '01',
    title: 'Introduction',
    description: 'Understand what bookkeeping is and why every institution needs it.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    href: '#introduction',
    color: 'bg-green-50 border-green-200 text-green-700',
    iconBg: 'bg-green-600',
  },
  {
    number: '02',
    title: 'Basic Concepts',
    description: 'Learn income, expenses, cash books, receipts, and financial records.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    href: '#concepts',
    color: 'bg-teal-50 border-teal-200 text-teal-700',
    iconBg: 'bg-teal-600',
  },
  {
    number: '03',
    title: 'Interactive Cash Book',
    description: 'Practice recording transactions in a real cash book simulation.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    href: '#cashbook',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    iconBg: 'bg-emerald-600',
  },
  {
    number: '04',
    title: 'Profit & Loss',
    description: 'Calculate profit and loss using our interactive calculator.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    href: '#profit-loss',
    color: 'bg-amber-50 border-amber-200 text-amber-700',
    iconBg: 'bg-amber-600',
  },
  {
    number: '05',
    title: 'Stock Control',
    description: 'Track goods bought, sold, and remaining stock in real time.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    href: '#stock',
    color: 'bg-orange-50 border-orange-200 text-orange-700',
    iconBg: 'bg-orange-600',
  },
  {
    number: '06',
    title: 'Quiz',
    description: 'Test your knowledge and see how much you have learned.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    href: '#quiz',
    color: 'bg-violet-50 border-violet-200 text-violet-700',
    iconBg: 'bg-violet-600',
  },
];

export default function LearningPath() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Your Learning Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            What You Will Learn
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Six clear modules that take you from the basics of bookkeeping all the
            way to hands-on practice and self-assessment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => (
            <a
              key={mod.number}
              href={mod.href}
              className={`card-hover group flex flex-col border-2 rounded-2xl p-6 ${mod.color} transition-all`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${mod.iconBg} text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm`}>
                  {mod.icon}
                </div>
                <span className="text-3xl font-black opacity-20">{mod.number}</span>
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">{mod.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">{mod.description}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all">
                <span>Go to module</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
