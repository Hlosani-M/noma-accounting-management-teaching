const benefits = [
  {
    icon: '🛡️',
    title: 'Better Financial Control',
    description:
      'When every transaction is recorded, you always know exactly how much money you have and where it is going. No more guessing.',
  },
  {
    icon: '📉',
    title: 'Reduced Losses',
    description:
      'Proper records make it easy to spot unusual spending, missing money, or stock shortages before they become big problems.',
  },
  {
    icon: '🎯',
    title: 'Improved Decision-Making',
    description:
      'With accurate financial data, institution leaders can make smarter decisions about spending, saving, and investing.',
  },
  {
    icon: '🤝',
    title: 'Increased Accountability',
    description:
      'When records are kept, every person handling money is accountable. This builds trust among staff, students, and the community.',
  },
];

const challenges = [
  {
    problem: 'Poor Record Keeping',
    description: 'Transactions are recorded late, incorrectly, or not at all — making it impossible to know the true financial position.',
    solution: 'Daily Recording',
    solutionDetail: 'Record every transaction on the same day it happens. Never wait until the end of the week.',
    icon: '📝',
  },
  {
    problem: 'Missing Receipts',
    description: 'Payments are made without collecting a receipt, or receipts are lost before they can be filed.',
    solution: 'Proper Filing',
    solutionDetail: 'File all receipts immediately in a dedicated folder, sorted by date. Keep duplicate copies where possible.',
    icon: '🧾',
  },
  {
    problem: 'Lack of Knowledge',
    description: 'People managing finances have not been trained in basic bookkeeping, leading to errors and confusion.',
    solution: 'Simple Methods',
    solutionDetail: 'Use basic tools like a ruled cash book and receipt book. No expensive software needed — consistency matters most.',
    icon: '📚',
  },
];

const methods = [
  {
    icon: '📅',
    title: 'Daily Recording',
    description: 'Record all transactions every single day — never delay. Even a busy day has five minutes for bookkeeping.',
  },
  {
    icon: '📒',
    title: 'Cash Books & Receipt Books',
    description:
      'Use a cash book to record money in and out. Issue a numbered receipt for every payment received. File payment receipts when spending.',
  },
  {
    icon: '🏫',
    title: 'Real-World Application',
    description:
      'Apply bookkeeping in actual institutional settings — whether that is a school tuckshop, a community project fund, or a school accounts office.',
  },
];

export default function BenefitsAndChallenges() {
  return (
    <>
      {/* Methods section */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-white/10 border border-white/20 text-green-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Methods Used
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How to Practice Bookkeeping
            </h2>
            <p className="text-green-200 max-w-xl mx-auto">
              Good bookkeeping does not require expensive software. These three simple methods
              are all you need to get started.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {methods.map((m) => (
              <div
                key={m.title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 card-hover"
              >
                <div className="text-4xl mb-4">{m.icon}</div>
                <h3 className="font-bold text-white text-lg mb-3">{m.title}</h3>
                <p className="text-green-200 text-sm leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Why Proper Bookkeeping Matters
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              When institutions commit to good bookkeeping, the results are visible in every
              aspect of their operations.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-gradient-to-br from-green-50 to-white border border-green-200 rounded-2xl p-6 card-hover"
              >
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2">{b.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Challenges & Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Common Problems — And How to Solve Them
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Every institution faces bookkeeping challenges. The good news is that each one
              has a straightforward, practical solution.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {challenges.map((ch) => (
              <div key={ch.problem} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm card-hover">
                <div className="p-6 border-b border-red-100 bg-red-50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-3xl">{ch.icon}</div>
                    <div>
                      <p className="text-xs font-bold text-red-500 uppercase tracking-wide mb-0.5">Challenge</p>
                      <h3 className="font-bold text-slate-900">{ch.problem}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{ch.description}</p>
                </div>
                <div className="p-6 bg-green-50">
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-xs font-bold text-green-700 uppercase tracking-wide">Solution: {ch.solution}</p>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{ch.solutionDetail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-20 bg-gradient-to-br from-green-800 to-teal-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-6">🏆</div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Conclusion</h2>
          <p className="text-xl text-green-100 leading-relaxed mb-6 max-w-2xl mx-auto">
            Bookkeeping plays an important role in improving financial management in Tsholotsho
            institutions. By keeping proper records of income and expenses, institutions are
            able to control their finances, reduce losses, and make better decisions.
          </p>
          <p className="text-lg text-green-200 leading-relaxed max-w-xl mx-auto">
            Simple bookkeeping methods help ensure that operations run efficiently —
            even without expensive software or accounting qualifications.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#quiz"
              className="bg-white text-green-800 font-bold px-6 py-3.5 rounded-xl hover:bg-green-50 transition-colors"
            >
              Test Your Knowledge
            </a>
            <a
              href="#introduction"
              className="border-2 border-white/40 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              Review the Modules
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
