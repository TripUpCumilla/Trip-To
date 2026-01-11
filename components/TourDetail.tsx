
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { generateTourPDF } from '../services/pdfService';
import { 
  ArrowLeft, Users, Wallet, 
  FileText, Plus, Phone, 
  Tag, Download, Trash2,
  CheckCircle2, Clock, AlertCircle
} from 'lucide-react';

interface TourDetailProps {
  tourId: string;
  onBack: () => void;
}

const TourDetail: React.FC<TourDetailProps> = ({ tourId, onBack }) => {
  const { tours, guests, expenses, addGuest, addExpense, deleteGuest, deleteExpense } = useAppContext();
  const [activeTab, setActiveTab] = useState<'GUESTS' | 'EXPENSES'>('GUESTS');
  const [isAddingGuest, setIsAddingGuest] = useState(false);
  const [isAddingExpense, setIsAddingExpense] = useState(false);

  const tour = tours.find(t => t.id === tourId);
  const tourGuests = guests.filter(g => g.tourId === tourId);
  const tourExpenses = expenses.filter(e => e.tourId === tourId);

  const stats = useMemo(() => {
    const collected = tourGuests.reduce((sum, g) => sum + g.paidAmount, 0);
    const spent = tourExpenses.reduce((sum, e) => sum + e.amount, 0);
    return { collected, spent, profit: collected - spent };
  }, [tourGuests, tourExpenses]);

  if (!tour) return <div className="p-10 text-center">Tour not found</div>;

  const handleExportPDF = () => {
    generateTourPDF(tour, tourGuests, tourExpenses);
  };

  return (
    <div className="flex flex-col h-full bg-neutral-950 animate-in slide-in-from-right-10 duration-500">
      {/* Detail Header */}
      <div className="px-6 py-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2.5 rounded-xl bg-neutral-900 text-white border border-neutral-800">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button 
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 text-white border border-neutral-800 text-xs font-bold"
            >
              <Download size={16} /> PDF
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black text-white">{tour.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 bg-red-500/10 px-2 py-1 rounded-full">
              {new Date(tour.date).toDateString()}
            </span>
            <span className="text-neutral-500 text-xs font-medium">• Host: {tour.hostName}</span>
          </div>
        </div>

        {/* Mini Stats Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-2xl">
            <p className="text-[9px] font-bold text-neutral-500 uppercase mb-1">Guests</p>
            <p className="text-sm font-black text-white">{tourGuests.length}/{tour.totalSeats}</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-2xl">
            <p className="text-[9px] font-bold text-neutral-500 uppercase mb-1">Income</p>
            <p className="text-sm font-black text-emerald-500">৳{stats.collected}</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-2xl">
            <p className="text-[9px] font-bold text-neutral-500 uppercase mb-1">Profit</p>
            <p className="text-sm font-black text-white">৳{stats.profit}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-neutral-900 rounded-2xl border border-neutral-800 mt-2">
          <button 
            onClick={() => setActiveTab('GUESTS')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'GUESTS' ? 'bg-neutral-800 text-white shadow-sm' : 'text-neutral-500'}`}
          >
            <Users size={16} /> Guest List
          </button>
          <button 
            onClick={() => setActiveTab('EXPENSES')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'EXPENSES' ? 'bg-neutral-800 text-white shadow-sm' : 'text-neutral-500'}`}
          >
            <Wallet size={16} /> Expenses
          </button>
        </div>
      </div>

      {/* Dynamic Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        {activeTab === 'GUESTS' ? (
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-neutral-400">Manage Bookings</h3>
                <button 
                    onClick={() => setIsAddingGuest(true)}
                    className="flex items-center gap-1.5 text-[10px] font-bold bg-red-600 text-white px-3 py-1.5 rounded-full"
                >
                    <Plus size={12} /> ADD GUEST
                </button>
            </div>
            {tourGuests.map(guest => (
              <div key={guest.id} className="bg-neutral-900/50 border border-neutral-800 rounded-[1.5rem] p-4 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${guest.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>
                    {guest.seatNumber}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{guest.name}</h4>
                    <p className="text-[10px] text-neutral-500 font-medium flex items-center gap-1">
                      <Phone size={10} /> {guest.mobile}
                    </p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <p className="text-xs font-black text-white">৳ {guest.paidAmount}</p>
                    <p className={`text-[9px] font-bold uppercase tracking-wider ${guest.paymentStatus === 'Paid' ? 'text-emerald-500' : 'text-orange-500'}`}>
                      {guest.paymentStatus}
                    </p>
                  </div>
                  <button onClick={() => deleteGuest(guest.id)} className="p-2 text-neutral-700 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {tourGuests.length === 0 && (
              <div className="p-12 text-center text-neutral-600 italic text-sm">No guests booked yet.</div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4 mt-2">
             <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-neutral-400">Expense Tracking</h3>
                <button 
                    onClick={() => setIsAddingExpense(true)}
                    className="flex items-center gap-1.5 text-[10px] font-bold bg-neutral-800 text-white px-3 py-1.5 rounded-full border border-neutral-700"
                >
                    <Plus size={12} /> ADD EXPENSE
                </button>
            </div>
            {tourExpenses.map(expense => (
              <div key={expense.id} className="bg-neutral-900/50 border border-neutral-800 rounded-[1.5rem] p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                    <Tag size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{expense.category}</h4>
                    <p className="text-[10px] text-neutral-500 font-medium">{expense.note}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <p className="text-sm font-black text-white">৳ {expense.amount}</p>
                  <button onClick={() => deleteExpense(expense.id)} className="p-2 text-neutral-700 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
             {tourExpenses.length === 0 && (
              <div className="p-12 text-center text-neutral-600 italic text-sm">No expenses recorded.</div>
            )}
          </div>
        )}
      </div>

      {/* Add Guest Modal */}
      {isAddingGuest && (
        <Modal 
            title="Add Guest" 
            onClose={() => setIsAddingGuest(false)}
            onSave={(data) => {
                addGuest({ ...data, tourId: tour.id });
                setIsAddingGuest(false);
            }}
            fields={[
                { name: 'name', label: 'Guest Name', type: 'text', placeholder: 'Enter name' },
                { name: 'mobile', label: 'Mobile Number', type: 'text', placeholder: '01XXXXXXXXX' },
                { name: 'seatNumber', label: 'Seat #', type: 'text', placeholder: 'e.g. A1' },
                { name: 'paidAmount', label: 'Amount Paid', type: 'number', placeholder: '0' },
                { name: 'paymentStatus', label: 'Status', type: 'select', options: ['Paid', 'Partial', 'Unpaid'] },
            ]}
        />
      )}

      {/* Add Expense Modal */}
      {isAddingExpense && (
        <Modal 
            title="Add Expense" 
            onClose={() => setIsAddingExpense(false)}
            onSave={(data) => {
                addExpense({ ...data, tourId: tour.id });
                setIsAddingExpense(false);
            }}
            fields={[
                { name: 'category', label: 'Category', type: 'select', options: ['Transport', 'Hotel', 'Food', 'Guide', 'Other'] },
                { name: 'amount', label: 'Amount', type: 'number', placeholder: '0' },
                { name: 'note', label: 'Notes', type: 'text', placeholder: 'Short detail' },
            ]}
        />
      )}
    </div>
  );
};

// Reusable Modal Component for this Screen
const Modal: React.FC<{ 
    title: string; 
    onClose: () => void; 
    onSave: (data: any) => void;
    fields: any[];
}> = ({ title, onClose, onSave, fields }) => {
    const [vals, setVals] = useState<any>({});
    
    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in">
            <div className="bg-neutral-950 w-full max-w-lg border border-neutral-800 rounded-[2.5rem] p-8 animate-in slide-in-from-bottom-10">
                <h3 className="text-xl font-black text-white mb-6">{title}</h3>
                <div className="flex flex-col gap-4">
                    {fields.map(f => (
                        <div key={f.name} className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold text-neutral-500 tracking-widest">{f.label}</label>
                            {f.type === 'select' ? (
                                <select 
                                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white appearance-none"
                                    onChange={e => setVals({...vals, [f.name]: e.target.value})}
                                    defaultValue={f.options[0]}
                                >
                                    {f.options.map((o: string) => <option key={o} value={o}>{o}</option>)}
                                </select>
                            ) : (
                                <input 
                                    type={f.type}
                                    placeholder={f.placeholder}
                                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white"
                                    onChange={e => setVals({...vals, [f.name]: f.type === 'number' ? parseFloat(e.target.value) : e.target.value})}
                                />
                            )}
                        </div>
                    ))}
                    <div className="flex gap-3 mt-4">
                        <button onClick={onClose} className="flex-1 py-4 bg-neutral-900 border border-neutral-800 text-white font-bold rounded-2xl">Cancel</button>
                        <button 
                            onClick={() => onSave({...vals, 
                                ...(vals.category ? {} : { paymentStatus: vals.paymentStatus || 'Paid' }),
                                ...(vals.paymentStatus ? {} : { category: vals.category || 'Transport' })
                            })} 
                            className="flex-1 py-4 bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-600/20"
                        >
                            Save Record
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourDetail;
