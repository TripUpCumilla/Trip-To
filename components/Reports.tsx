
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { generateFullReportPDF } from '../services/pdfService';
import { 
  Calendar, FileDown, TrendingUp, 
  ArrowUp, ArrowDown, PieChart as PieIcon,
  ChevronRight
} from 'lucide-react';

const Reports: React.FC = () => {
  const { tours, guests, expenses } = useAppContext();
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const filteredData = useMemo(() => {
    // If date range is set, filter. Otherwise show all-time.
    const start = dateRange.start ? new Date(dateRange.start) : null;
    const end = dateRange.end ? new Date(dateRange.end) : null;

    const filteredTours = tours.filter(t => {
      const d = new Date(t.date);
      if (start && d < start) return false;
      if (end && d > end) return false;
      return true;
    });

    const tourIds = filteredTours.map(t => t.id);
    const fGuests = guests.filter(g => tourIds.includes(g.tourId));
    const fExpenses = expenses.filter(e => tourIds.includes(e.tourId));

    const income = fGuests.reduce((s, g) => s + g.paidAmount, 0);
    const spent = fExpenses.reduce((s, e) => s + e.amount, 0);

    return { tours: filteredTours, guests: fGuests, expenses: fExpenses, income, spent, profit: income - spent };
  }, [tours, guests, expenses, dateRange]);

  const handleDownload = () => {
    generateFullReportPDF(filteredData.tours, filteredData.guests, filteredData.expenses, dateRange);
  };

  return (
    <div className="px-6 py-4 flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white">Reports</h2>
        <button 
          onClick={handleDownload}
          className="bg-neutral-900 border border-neutral-800 text-white p-3 rounded-2xl hover:bg-neutral-800 transition-colors"
        >
          <FileDown size={20} />
        </button>
      </div>

      {/* Date Filter */}
      <div className="bg-neutral-900/40 border border-neutral-800 rounded-3xl p-5 flex flex-col gap-4">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Filter by Date Range</p>
        <div className="grid grid-cols-2 gap-4">
          <input 
            type="date" 
            className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white"
            value={dateRange.start}
            onChange={e => setDateRange({...dateRange, start: e.target.value})}
          />
          <input 
            type="date" 
            className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white"
            value={dateRange.end}
            onChange={e => setDateRange({...dateRange, end: e.target.value})}
          />
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-6 rounded-[2rem] shadow-xl">
          <p className="text-neutral-500 text-xs font-medium mb-1">Estimated Net Profit</p>
          <h3 className="text-3xl font-black text-white">৳ {filteredData.profit.toLocaleString()}</h3>
          <div className="flex gap-4 mt-6">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-emerald-500 mb-1">
                <ArrowUp size={14} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Income</span>
              </div>
              <p className="text-lg font-bold text-white">৳ {filteredData.income.toLocaleString()}</p>
            </div>
            <div className="w-[1px] bg-neutral-800 h-10 self-center"></div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-red-500 mb-1">
                <ArrowDown size={14} />
                <span className="text-[10px] font-bold uppercase tracking-wider">Expenses</span>
              </div>
              <p className="text-lg font-bold text-white">৳ {filteredData.spent.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown Mock */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-white">Expense Breakdown</h3>
        <div className="bg-neutral-900/30 rounded-3xl p-4 border border-neutral-800 divide-y divide-neutral-800/50">
          {['Transport', 'Hotel', 'Food', 'Guide', 'Other'].map(cat => {
            const amount = filteredData.expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0);
            const total = filteredData.spent || 1;
            const percent = Math.round((amount / total) * 100);
            
            return (
              <div key={cat} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${cat === 'Transport' ? 'bg-blue-500' : cat === 'Hotel' ? 'bg-purple-500' : cat === 'Food' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                  <span className="text-sm font-medium text-neutral-300">{cat}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">৳ {amount.toLocaleString()}</p>
                  <p className="text-[10px] text-neutral-500">{percent}% of total</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Reports;
