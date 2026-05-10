const objectives = [
  {
    icon: '📋',
    title: 'Understand Financial Records',
    description:
      'Learn why recording every financial transaction matters for your institution and how it keeps you in control.',
  },
  {
    icon: '✏️',
    title: 'Apply Basic Bookkeeping Skills',
    description:
      'Use practical tools like cash books, receipt books, and stock registers in your day-to-day operations.',
  },
  {
    icon: '🛡️',
    title: 'Improve Accountability',
    description:
      'Create a culture of transparency where every cent is recorded and everyone is responsible.',
  },
  {
    icon: '📉',
    title: 'Reduce Financial Losses',
    description:
      'Spot problems early, prevent theft, and stop money from slipping through the cracks.',
  },
];

const institutions = [
  { name: 'Schools', icon: '🏫', detail: 'Track fees, grants, stationery costs, and salaries' },
  { name: 'Tuckshops', icon: '🛒', detail: 'Manage stock, sales income, and daily expenses' },
  { name: 'Community Projects', icon: '🤝', detail: 'Record donations, project costs, and accountability reports' },
];

export default function IntroductionSection() {
  return (
    <section id="introduction" className="section-anchor py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 01</div>
          <div className="h-px flex-1 bg-green-100" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              What is{' '}
              <span className="gradient-text">Bookkeeping</span>?
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Bookkeeping is the process of{' '}
              <strong className="text-slate-800">recording all financial transactions</strong> of
              a business or institution. Every time money comes in or goes out, it must be written down.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              In Tsholotsho institutions such as <strong className="text-slate-800">schools, tuckshops,
              and community projects</strong>, proper bookkeeping is essential for managing money,
              tracking income and expenses, and ensuring accountability.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              It helps institutions <strong className="text-slate-800">reduce losses</strong> and
              improve <strong className="text-slate-800">financial control</strong> — so that every
              shilling is accounted for.
            </p>
          </div>

          {/* Definition card */}
          <div className="bg-gradient-to-br from-green-50 to-teal-50 border border-green-200 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-green-600 text-white w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                💡
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">Key Definition</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Bookkeeping = systematically recording, organising, and storing all financial
                  transactions so that the financial health of your institution is always clear.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                It applies to:
              </p>
              {institutions.map((inst) => (
                <div key={inst.name} className="flex items-start gap-3 bg-white rounded-xl p-3 border border-green-100">
                  <span className="text-2xl">{inst.icon}</span>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{inst.name}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{inst.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Objectives */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2 text-center">Learning Objectives</h3>
          <p className="text-slate-500 text-center mb-8">By the end of this course, you will be able to:</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {objectives.map((obj, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm card-hover"
              >
                <div className="text-3xl mb-3">{obj.icon}</div>
                <h4 className="font-bold text-slate-800 mb-2 text-sm leading-snug">{obj.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{obj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
