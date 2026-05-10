'use client';

import { useState } from 'react';

interface IncomeItem { id: number; label: string; amount: string }
interface ExpenseItem { id: number; label: string; amount: string }

let incId = 3;
let expId = 3;

export default function ProfitCalculator() {
  const [incomeItems, setIncomeItems] = useState<IncomeItem[]>([
    { id: 1, label: 'Sales', amount: '500' },
    { id: 2, label: 'Fees collected', amount: '200' },
  ]);
  const [expenseItems, setExpenseItems] = useState<ExpenseItem[]>([
    { id: 1, label: 'Stock purchased', amount: '180' },
    { id: 2, label: 'Wages', amount: '150' },
  ]);

  const totalIncome = incomeItems.reduce((s, i) => s + (parseFloat(i.amount) || 0), 0);
  const totalExpenses = expenseItems.reduce((s, e) => s + (parseFloat(e.amount) || 0), 0);
  const result = totalIncome - totalExpenses;
  const isProfit = result >= 0;
  const margin = totalIncome > 0 ? Math.abs(result / totalIncome) * 100 : 0;

  function addIncome() {
    setIncomeItems((prev) => [...prev, { id: incId++, label: '', amount: '' }]);
  }
  function addExpense() {
    setExpenseItems((prev) => [...prev, { id: expId++, label: '', amount: '' }]);
  }
  function updateIncome(id: number, field: 'label' | 'amount', value: string) {
    setIncomeItems((prev) => prev.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  }
  function updateExpense(id: number, field: 'label' | 'amount', value: string) {
    setExpenseItems((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  }
  function removeIncome(id: number) {
    setIncomeItems((prev) => prev.filter((i) => i.id !== id));
  }
  function removeExpense(id: number) {
    setExpenseItems((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <section id="profit-loss" className="section-anchor py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 04</div>
          <div className="h-px flex-1 bg-amber-100" />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Profit & Loss Calculator
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Enter your institution&apos;s income and expenses to instantly calculate whether
            you are making a profit or a loss. Edit any value and the result updates live.
          </p>
        </div>

        {/* Result banner */}
        <div
          className={`rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
            isProfit ? 'bg-green-600' : 'bg-red-600'
          } text-white shadow-lg`}
        >
          <div>
            <p className="text-sm font-medium opacity-80 mb-1">
              {isProfit ? '✓ Your institution is making a PROFIT' : '⚠ Your institution is making a LOSS'}
            </p>
            <p className="text-4xl font-black">
              {isProfit ? '+' : '-'}${Math.abs(result).toFixed(2)}
            </p>
            <p className="text-sm opacity-80 mt-1">
              {isProfit
                ? `That is ${margin.toFixed(1)}% profit margin — keep it up!`
                : `Expenses exceed income by ${margin.toFixed(1)}% — review your costs.`}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <p className="text-sm opacity-70">Total Income</p>
            <p className="text-xl font-bold">${totalIncome.toFixed(2)}</p>
            <p className="text-sm opacity-70 mt-2">Total Expenses</p>
            <p className="text-xl font-bold">${totalExpenses.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Income column */}
          <div className="bg-white border border-green-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-green-600 px-6 py-4 flex items-center justify-between">
              <h3 className="text-white font-bold flex items-center gap-2">
                <span>💰</span> Income
              </h3>
              <span className="text-green-200 text-sm font-semibold">${totalIncome.toFixed(2)}</span>
            </div>
            <div className="p-4 space-y-3">
              {incomeItems.map((item) => (
                <div key={item.id} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Source (e.g. Sales)"
                    value={item.label}
                    onChange={(e) => updateIncome(item.id, 'label', e.target.value)}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <div className="relative w-28">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={item.amount}
                      onChange={(e) => updateIncome(item.id, 'amount', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg pl-6 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>
                  <button
                    onClick={() => removeIncome(item.id)}
                    className="text-slate-300 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={addIncome}
                className="w-full border-2 border-dashed border-green-300 text-green-600 rounded-xl py-2.5 text-sm font-semibold hover:bg-green-50 transition-colors flex items-center justify-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Income Source
              </button>
            </div>
          </div>

          {/* Expenses column */}
          <div className="bg-white border border-red-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-red-600 px-6 py-4 flex items-center justify-between">
              <h3 className="text-white font-bold flex items-center gap-2">
                <span>📤</span> Expenses
              </h3>
              <span className="text-red-200 text-sm font-semibold">${totalExpenses.toFixed(2)}</span>
            </div>
            <div className="p-4 space-y-3">
              {expenseItems.map((item) => (
                <div key={item.id} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Expense (e.g. Stock)"
                    value={item.label}
                    onChange={(e) => updateExpense(item.id, 'label', e.target.value)}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                  <div className="relative w-28">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={item.amount}
                      onChange={(e) => updateExpense(item.id, 'amount', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg pl-6 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>
                  <button
                    onClick={() => removeExpense(item.id)}
                    className="text-slate-300 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={addExpense}
                className="w-full border-2 border-dashed border-red-300 text-red-500 rounded-xl py-2.5 text-sm font-semibold hover:bg-red-50 transition-colors flex items-center justify-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Expense
              </button>
            </div>
          </div>
        </div>

        {/* Formula reminder */}
        <div className="mt-6 bg-slate-800 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="text-3xl">📐</div>
          <div className="text-center sm:text-left">
            <p className="font-bold mb-1">Remember the formula:</p>
            <p className="text-slate-300 font-mono text-sm">
              Profit / Loss = Total Income − Total Expenses
            </p>
            <p className="text-slate-400 text-xs mt-2">
              If the result is positive → Profit. If negative → Loss.
              Calculate this at the end of every week or month.
            </p>
          </div>
          <div className="ml-auto hidden sm:flex flex-col items-end text-right">
            <span className="text-slate-400 text-xs mb-1">Current Result</span>
            <span className={`text-2xl font-black ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
              {isProfit ? `+$${result.toFixed(2)}` : `-$${Math.abs(result).toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
