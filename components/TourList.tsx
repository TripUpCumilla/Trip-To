
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Search, Calendar, User, Users, ChevronRight, Trash2, Compass } from 'lucide-react';

interface TourListProps {
  onSelectTour: (id: string) => void;
}

const TourList: React.FC<TourListProps> = ({ onSelectTour }) => {
  const { tours, guests, addTour, deleteTour } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    hostName: '',
    totalSeats: 40,
    description: ''
  });

  const filteredTours = tours.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTour(formData);
    setFormData({ name: '', date: '', hostName: '', totalSeats: 40, description: '' });
    setIsAdding(false);
  };

  return (
    <div className="px-6 py-4 flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white">All Tours</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-red-600 hover:bg-red-500 text-white p-3 rounded-2xl shadow-[0_10px_20px_rgba(220,38,38,0.2)] active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
        <input 
          type="text" 
          placeholder="Search destinations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-3.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-red-500/50 transition-colors"
        />
      </div>

      {/* Tour Cards */}
      <div className="flex flex-col gap-4">
        {filteredTours.map((tour) => {
          const tourGuests = guests.filter(g => g.tourId === tour.id);
          const percentFull = Math.round((tourGuests.length / tour.totalSeats) * 100);

          return (
            <div 
              key={tour.id}
              className="bg-neutral-900/40 border border-neutral-800 rounded-3xl p-5 hover:border-red-500/30 transition-all group overflow-hidden relative"
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div onClick={() => onSelectTour(tour.id)} className="cursor-pointer flex-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors">{tour.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar size={12} className="text-red-500" />
                    <span className="text-xs text-neutral-400">{new Date(tour.date).toDateString()}</span>
                  </div>
                </div>
                <button 
                    onClick={(e) => { e.stopPropagation(); deleteTour(tour.id); }}
                    className="p-2 text-neutral-600 hover:text-red-500 transition-colors"
                >
                    <Trash2 size={16} />
                </button>
              </div>

              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-neutral-900 bg-neutral-800 flex items-center justify-center text-[8px] font-bold">
                        {tourGuests[i-1] ? tourGuests[i-1].name[0] : ''}
                      </div>
                    ))}
                    {tourGuests.length > 3 && (
                      <div className="w-6 h-6 rounded-full border-2 border-neutral-900 bg-red-600 flex items-center justify-center text-[8px] font-bold text-white">
                        +{tourGuests.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-500 font-medium">{tourGuests.length} Guests Joined</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-white">{percentFull}% Full</span>
                </div>
              </div>

              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden relative z-10">
                <div 
                  className="h-full bg-red-600 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(percentFull, 100)}%` }}
                ></div>
              </div>
              
              <button 
                onClick={() => onSelectTour(tour.id)}
                className="mt-5 w-full bg-neutral-800 hover:bg-neutral-700 py-3 rounded-2xl flex items-center justify-center gap-2 text-white text-xs font-bold transition-all"
              >
                Manage Bookings <ChevronRight size={14} />
              </button>
            </div>
          );
        })}

        {filteredTours.length === 0 && (
          <div className="py-20 flex flex-col items-center gap-4 text-neutral-500">
            <Compass size={48} className="opacity-20" />
            <p>No tours found. Start by creating one!</p>
          </div>
        )}
      </div>

      {/* Add Tour Modal Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-neutral-950 w-full max-w-lg border border-neutral-800 rounded-[2.5rem] p-8 shadow-[0_20px_60px_rgba(0,0,0,1)] animate-in slide-in-from-bottom-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-white">New Tour Event</h2>
              <button onClick={() => setIsAdding(false)} className="text-neutral-500 hover:text-white text-2xl">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 ml-1">Destination Name</label>
                <input 
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-red-500" 
                  placeholder="e.g. Sajek Valley Premium"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 ml-1">Date</label>
                  <input 
                    required
                    type="date"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-red-500" 
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 ml-1">Total Seats</label>
                  <input 
                    required
                    type="number"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-red-500" 
                    value={formData.totalSeats}
                    onChange={e => setFormData({...formData, totalSeats: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 ml-1">Host / Guide Name</label>
                <input 
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-red-500" 
                  placeholder="Enter hostname"
                  value={formData.hostName}
                  onChange={e => setFormData({...formData, hostName: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="mt-4 bg-red-600 hover:bg-red-500 text-white font-bold py-5 rounded-2xl shadow-[0_10px_30px_rgba(220,38,38,0.3)] transition-all"
              >
                Create Tour
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourList;
