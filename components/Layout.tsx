
import React from 'react';
import { Home, Compass, BarChart3, User, Bell } from 'lucide-react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  setView: (view: ViewType) => void;
  userName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, userName }) => {
  const navItems = [
    { icon: Home, label: 'Home', view: 'DASHBOARD' as ViewType },
    { icon: Compass, label: 'Tours', view: 'TOURS' as ViewType },
    { icon: BarChart3, label: 'Reports', view: 'REPORTS' as ViewType },
    { icon: User, label: 'Profile', view: 'PROFILE' as ViewType },
  ];

  return (
    <div className="flex flex-col h-full bg-neutral-950">
      {/* Header */}
      <header className="px-6 py-5 flex items-center justify-between bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 sticky top-0 z-30">
        <div>
          <h2 className="text-xs font-semibold text-red-500 uppercase tracking-widest mb-0.5">Trip Up Cumilla</h2>
          <h1 className="text-xl font-bold text-white">Hi, {userName.split(' ')[0]}!</h1>
        </div>
        <button className="p-2.5 rounded-xl bg-neutral-900 text-neutral-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-600 rounded-full border-2 border-neutral-900"></span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-neutral-900/90 backdrop-blur-xl border-t border-neutral-800 flex items-center justify-around px-4 z-40">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setView(item.view)}
            className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${
              currentView === item.view || (currentView === 'TOUR_DETAIL' && item.view === 'TOURS')
                ? 'text-red-500' 
                : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <item.icon size={22} className={currentView === item.view ? 'animate-bounce-short' : ''} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .animate-bounce-short {
          animation: bounce-short 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Layout;
