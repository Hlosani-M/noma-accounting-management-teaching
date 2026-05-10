'use client';

import { useState } from 'react';

interface Entry {
  id: number;
  date: string;
  details: string;
  moneyIn: string;
  moneyOut: string;
}

const initialEntries: Entry[] = [
  { id: 1, date: '01/04', details: 'Sales', moneyIn: '50', moneyOut: '' },
  { id: 2, date: '02/04', details: 'Bought stock', moneyIn: '', moneyOut: '30' },
  { id: 3, date: '03/04', details: 'School fees', moneyIn: '120', moneyOut: '' },
  { id: 4, date: '04/04', details: 'Transport', moneyIn: '', moneyOut: '15' },
];

let nextId = 5;

export default function CashBookInteractive() {
  const [entries, setEntries] = useState<Entry[]>(initialEntries);
  const [form, setForm] = useState({ date: '', details: '', moneyIn: '', moneyOut: '' });
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  const totalIn = entries.reduce((sum, e) => sum + (parseFloat(e.moneyIn) || 0), 0);
  const totalOut = entries.reduce((sum, e) => sum + (parseFloat(e.moneyOut) || 0), 0);
  const balance = totalIn - totalOut;

  function handleAdd() {
    if (!form.date || !form.details) {
      setError('Date and Details are required.');
      return;
    }
    if (!form.moneyIn && !form.moneyOut) {
      setError('Enter either Money In or Money Out.');
      return;
    }
    if (form.moneyIn && form.moneyOut) {
      setError('An entry should be either Money In or Money Out, not both.');
      return;
    }
    setError('');
    setEntries((prev) => [
      ...prev,
      { id: nextId++, date: form.date, details: form.details, moneyIn: form.moneyIn, moneyOut: form.moneyOut },
    ]);
    setForm({ date: '', details: '', moneyIn: '', moneyOut: '' });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleRemove(id: number) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  function handleReset() {
    setEntries(initialEntries);
    setForm({ date: '', details: '', moneyIn: '', moneyOut: '' });
    setError('');
  }

  return (
    <section id="cashbook" className="section-anchor py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 03</div>
          <div className="h-px flex-1 bg-emerald-100" />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Interactive Cash Book
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            A cash book records every transaction — money coming in and money going out.
            Practice adding entries and watch the balance update automatically.
          </p>
        </div>

        {/* What is a cash book info box */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-8 flex gap-4">
          <div className="text-2xl">📒</div>
          <div>
            <p className="font-semibold text-emerald-800 mb-1">How to use a Cash Book</p>
            <ul className="text-sm text-emerald-700 space-y-1">
              <li>• Write the <strong>date</strong> of every transaction</li>
              <li>• Describe what happened in <strong>Details</strong></li>
              <li>• Enter the amount in <strong>Money In</strong> when you receive money</li>
              <li>• Enter the amount in <strong>Money Out</strong> when you spend money</li>
              <li>• The <strong>balance</strong> = Total Money In − Total Money Out</li>
            </ul>
          </div>
        </div>

        {/* Cash Book Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="bg-green-700 px-6 py-4 flex items-center justify-between">
            <h3 className="text-white font-bold text-lg">Cash Book</h3>
            <button
              onClick={handleReset}
              className="text-green-200 hover:text-white text-sm flex items-center gap-1 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset to default
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-green-50 border-b border-green-200">
                  <th className="text-left px-6 py-3 text-slate-600 font-semibold">Date</th>
                  <th className="text-left px-6 py-3 text-slate-600 font-semibold">Details</th>
                  <th className="text-right px-6 py-3 text-green-700 font-semibold">Money In ($)</th>
                  <th className="text-right px-6 py-3 text-red-600 font-semibold">Money Out ($)</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => (
                  <tr
                    key={entry.id}
                    className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'} hover:bg-green-50/50 transition-colors`}
                  >
                    <td className="px-6 py-3 text-slate-500">{entry.date}</td>
                    <td className="px-6 py-3 text-slate-800 font-medium">{entry.details}</td>
                    <td className="px-6 py-3 text-right text-green-700 font-semibold">
                      {entry.moneyIn ? `$${parseFloat(entry.moneyIn).toFixed(2)}` : ''}
                    </td>
                    <td className="px-6 py-3 text-right text-red-600 font-semibold">
                      {entry.moneyOut ? `$${parseFloat(entry.moneyOut).toFixed(2)}` : ''}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleRemove(entry.id)}
                        className="text-slate-300 hover:text-red-400 transition-colors"
                        aria-label="Remove entry"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-800 text-white">
                  <td className="px-6 py-4 font-bold" colSpan={2}>TOTALS</td>
                  <td className="px-6 py-4 text-right font-bold text-green-300">${totalIn.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-bold text-red-300">${totalOut.toFixed(2)}</td>
                  <td />
                </tr>
                <tr className={`${balance >= 0 ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                  <td className="px-6 py-4 font-bold text-lg" colSpan={2}>
                    {balance >= 0 ? '✓ Closing Balance' : '⚠ Deficit'}
                  </td>
                  <td className="px-6 py-4 text-right font-black text-xl" colSpan={2}>
                    ${Math.abs(balance).toFixed(2)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Add entry form */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add New Transaction
          </h4>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Date</label>
              <input
                type="text"
                placeholder="e.g. 05/04"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Details</label>
              <input
                type="text"
                placeholder="e.g. Sales, Wages"
                value={form.details}
                onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-green-600 mb-1.5 uppercase tracking-wide">Money In ($)</label>
              <input
                type="number"
                min="0"
                placeholder="0.00"
                value={form.moneyIn}
                onChange={(e) => setForm((f) => ({ ...f, moneyIn: e.target.value, moneyOut: '' }))}
                className="w-full border border-green-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-red-500 mb-1.5 uppercase tracking-wide">Money Out ($)</label>
              <input
                type="number"
                min="0"
                placeholder="0.00"
                value={form.moneyOut}
                onChange={(e) => setForm((f) => ({ ...f, moneyOut: e.target.value, moneyIn: '' }))}
                className="w-full border border-red-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent bg-white"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm mb-3 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </p>
          )}

          <button
            onClick={handleAdd}
            className="bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {added ? '✓ Entry Added!' : 'Add Entry'}
          </button>
        </div>

        {/* Tip */}
        <div className="mt-6 flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <span className="text-xl">💡</span>
          <p className="text-sm text-amber-800">
            <strong>Tip:</strong> Record every single transaction — even small ones. Many institutions
            lose money because small expenses are not recorded. Consistent daily recording is the
            number one bookkeeping habit to develop.
          </p>
        </div>
      </div>
    </section>
  );
}
