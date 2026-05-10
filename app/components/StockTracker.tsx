'use client';

import { useState } from 'react';

interface StockItem {
  id: number;
  name: string;
  opening: number;
  bought: number;
  sold: number;
}

let sid = 5;

export default function StockTracker() {
  const [items, setItems] = useState<StockItem[]>([
    { id: 1, name: 'Exercise Books', opening: 50, bought: 100, sold: 80 },
    { id: 2, name: 'Pens', opening: 200, bought: 300, sold: 250 },
    { id: 3, name: 'Bread Loaves', opening: 10, bought: 60, sold: 58 },
    { id: 4, name: 'Soft Drinks', opening: 24, bought: 144, sold: 130 },
  ]);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState('');

  function update(id: number, field: keyof StockItem, value: string) {
    const num = parseInt(value) || 0;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: num < 0 ? 0 : num } : item))
    );
  }

  function addItem() {
    if (!newName.trim()) { setAddError('Enter a product name.'); return; }
    setItems((prev) => [...prev, { id: sid++, name: newName.trim(), opening: 0, bought: 0, sold: 0 }]);
    setNewName('');
    setAddError('');
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const statusBadge = (remaining: number, total: number) => {
    const pct = total > 0 ? remaining / total : 1;
    if (remaining <= 0) return { label: 'Out of Stock', cls: 'bg-red-100 text-red-700' };
    if (pct < 0.2) return { label: 'Low Stock', cls: 'bg-amber-100 text-amber-700' };
    return { label: 'In Stock', cls: 'bg-green-100 text-green-700' };
  };

  return (
    <section id="stock" className="section-anchor py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">MODULE 05</div>
          <div className="h-px flex-1 bg-orange-100" />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Stock Control Tracker
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Stock control means tracking every item from the moment it arrives to the moment
            it is sold. This prevents theft, helps with reordering, and gives you a clear picture
            of your inventory.
          </p>
        </div>

        {/* How it works */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: '📥', label: 'Opening Stock', desc: 'What you had at the start of the period' },
            { icon: '➕', label: 'Stock Bought', desc: 'New goods received during the period' },
            { icon: '📤', label: 'Stock Sold', desc: 'Goods that left your hands (sold or used)' },
          ].map((step) => (
            <div key={step.label} className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{step.icon}</div>
              <p className="font-bold text-slate-800 text-sm mb-1">{step.label}</p>
              <p className="text-slate-500 text-xs">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Formula box */}
        <div className="bg-slate-800 text-white rounded-xl px-6 py-4 mb-8 flex flex-wrap gap-4 items-center justify-between">
          <div>
            <p className="text-slate-400 text-xs mb-1 uppercase tracking-wide">Stock Formula</p>
            <p className="font-mono text-sm">
              <span className="text-orange-300">Closing Stock</span> = Opening Stock + Bought − Sold
            </p>
          </div>
          <div className="text-slate-400 text-xs">
            Any large difference between expected and actual stock may indicate theft or waste.
          </div>
        </div>

        {/* Stock table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="bg-orange-600 px-6 py-4">
            <h3 className="text-white font-bold">Stock Register</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-orange-50 border-b border-orange-200">
                  <th className="text-left px-5 py-3 text-slate-600 font-semibold">Product</th>
                  <th className="text-center px-4 py-3 text-slate-600 font-semibold">Opening</th>
                  <th className="text-center px-4 py-3 text-green-700 font-semibold">Bought</th>
                  <th className="text-center px-4 py-3 text-red-600 font-semibold">Sold</th>
                  <th className="text-center px-4 py-3 text-orange-700 font-semibold">Remaining</th>
                  <th className="text-center px-4 py-3 text-slate-600 font-semibold">Status</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => {
                  const remaining = item.opening + item.bought - item.sold;
                  const total = item.opening + item.bought;
                  const badge = statusBadge(remaining, total);
                  return (
                    <tr
                      key={item.id}
                      className={`border-b border-slate-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                    >
                      <td className="px-5 py-3 font-medium text-slate-800">{item.name}</td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="number"
                          min="0"
                          value={item.opening}
                          onChange={(e) => update(item.id, 'opening', e.target.value)}
                          className="w-20 border border-slate-200 rounded-lg px-2 py-1 text-center text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="number"
                          min="0"
                          value={item.bought}
                          onChange={(e) => update(item.id, 'bought', e.target.value)}
                          className="w-20 border border-green-200 rounded-lg px-2 py-1 text-center text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="number"
                          min="0"
                          value={item.sold}
                          onChange={(e) => update(item.id, 'sold', e.target.value)}
                          className="w-20 border border-red-200 rounded-lg px-2 py-1 text-center text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`font-bold text-base ${remaining <= 0 ? 'text-red-600' : remaining < 10 ? 'text-amber-600' : 'text-green-700'}`}>
                          {remaining}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-slate-300 hover:text-red-400 transition-colors"
                          aria-label="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add product */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-48">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
              New Product Name
            </label>
            <input
              type="text"
              placeholder="e.g. Notebooks, Sugar"
              value={newName}
              onChange={(e) => { setNewName(e.target.value); setAddError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
            />
            {addError && <p className="text-red-500 text-xs mt-1">{addError}</p>}
          </div>
          <button
            onClick={addItem}
            className="bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-700 transition-colors text-sm flex items-center gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </button>
        </div>

        <div className="mt-6 flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <span className="text-xl">💡</span>
          <p className="text-sm text-amber-800">
            <strong>Best practice:</strong> Do a physical stock count at the end of every week and
            compare it with your register. If the physical count is lower than the register shows,
            investigate immediately — this could indicate theft or recording errors.
          </p>
        </div>
      </div>
    </section>
  );
}
