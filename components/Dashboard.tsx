
import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  TrendingUp, Users, Wallet, 
  MapPin, Plus, ArrowUpRight, 
  ArrowDownRight, CreditCard,
  Compass
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface DashboardProps {
  onNavigateTour: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigateTour }) => {
  const { tours, guests, expenses } = useAppContext();

  const stats = useMemo(() => {
    const totalIncome = guests.reduce((sum, g) => sum + g.paidAmount, 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const netProfit = totalIncome - totalExpenses;
    
    return {
      tours: tours.length,
      guests: guests.length,
      income: totalIncome,
      expenses: totalExpenses,
      profit: netProfit
    };
  }, [tours, guests, expenses]);

  // Mock chart data based on real data would be better, but we'll simulate monthly trends
  const chartData = [
    { name: 'Jan', income: 4000, profit: 2400 },
    { name: 'Feb', income: 3000, profit: 1398 },
    { name: 'Mar', income: 2000, profit: 9800 },
    { name: 'Apr', income: 2780, profit: 3908 },
    { name: 'May', income: 1890, profit: 4800 },
    { name: 'Jun', income: 2390, profit: 3800 },
  ];

  return (
    <div className="px-6 py-4 flex flex-col gap-6 animate-in fade-in duration-500">
      {/* 3D Main Card */}
      <div className="relative overflow-hidden p-6 rounded-[2.5rem] bg-gradient-to-br from-red-600 to-red-900 shadow-[0_20px_50px_rgba(220,38,38,0.3)] group">
        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 transform group-hover:rotate-12 transition-transform duration-700">
            {/* Fix: Added missing Compass icon */}
            <Compass size={120} color="white" />
        </div>
        <div className="relative z-10">
          <p className="text-red-100/80 text-sm font-medium mb-1">Total Net Profit</p>
          <h2 className="text-4xl font-bold text-white tracking-tight mb-6">৳ {stats.profit.toLocaleString()}</h2>
          <div className="flex gap-4">
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-3">
              <p className="text-red-100/60 text-[10px] uppercase font-bold tracking-widest mb-1">Income</p>
              <p className="text-white font-bold text-lg">৳ {stats.income.toLocaleString()}</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-3">
              <p className="text-red-100/60 text-[10px] uppercase font-bold tracking-widest mb-1">Expenses</p>
              <p className="text-white font-bold text-lg">৳ {stats.expenses.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800">
          <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-3">
            {/* Fix: Added missing Compass icon */}
            <Compass size={20} />
          </div>
          <p className="text-neutral-500 text-xs font-medium">Total Tours</p>
          <p className="text-xl font-bold text-white">{stats.tours}</p>
        </div>
        <div className="bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-3">
            <Users size={20} />
          </div>
          <p className="text-neutral-500 text-xs font-medium">Total Guests</p>
          <p className="text-xl font-bold text-white">{stats.guests}</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-neutral-900/30 border border-neutral-800 rounded-[2rem] p-5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-white">Profit Analytics</h3>
          <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-1 rounded-full font-bold">Monthly</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D32F2F" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D32F2F" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="profit" 
                stroke="#D32F2F" 
                fillOpacity={1} 
                fill="url(#colorProfit)" 
                strokeWidth={3}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Tours Preview */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white">Recent Tours</h3>
          <button className="text-xs text-red-500 font-bold">See All</button>
        </div>
        
        {tours.slice(0, 3).map((tour) => (
          <div 
            key={tour.id}
            onClick={() => onNavigateTour(tour.id)}
            className="flex items-center gap-4 bg-neutral-900/50 p-4 rounded-3xl border border-neutral-800 hover:border-red-500/50 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-800 flex items-center justify-center overflow-hidden">
                <img src={`https://picsum.photos/seed/${tour.id}/200`} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white text-sm">{tour.name}</h4>
              <p className="text-neutral-500 text-[10px] font-medium mt-0.5">{new Date(tour.date).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-bold text-sm">৳ {guests.filter(g => g.tourId === tour.id).reduce((s, g) => s + g.paidAmount, 0).toLocaleString()}</p>
              <p className="text-neutral-500 text-[10px]">Collected</p>
            </div>
          </div>
        ))}
        {tours.length === 0 && (
          <div className="p-10 text-center border-2 border-dashed border-neutral-800 rounded-3xl">
            <p className="text-neutral-500 text-sm">No tours created yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
