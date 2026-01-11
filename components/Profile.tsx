
import React from 'react';
import { User as UserType } from '../types';
import { 
  Settings, LogOut, Shield, 
  HelpCircle, ChevronRight, Share2 
} from 'lucide-react';

interface ProfileProps {
  user: UserType | null;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const menuItems = [
    { icon: Shield, label: 'Account Security', color: 'text-blue-500' },
    { icon: Share2, label: 'Share Application', color: 'text-emerald-500' },
    { icon: HelpCircle, label: 'Help & Support', color: 'text-orange-500' },
    { icon: Settings, label: 'Settings', color: 'text-neutral-400' },
  ];

  return (
    <div className="px-6 py-6 flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-red-500 to-red-900 flex items-center justify-center text-white text-3xl font-black shadow-2xl overflow-hidden">
             {user?.photoURL ? (
                <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
             ) : (
                user?.displayName?.[0] || 'U'
             )}
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-neutral-900 border-4 border-neutral-950 flex items-center justify-center text-red-500">
            <Settings size={14} />
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black text-white">{user?.displayName}</h2>
          <p className="text-neutral-500 text-sm font-medium">{user?.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {menuItems.map(item => (
          <button 
            key={item.label}
            className="flex items-center justify-between p-5 bg-neutral-900/50 border border-neutral-800 rounded-3xl hover:bg-neutral-900 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl bg-neutral-950 border border-neutral-800 ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="text-sm font-bold text-white">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-neutral-600" />
          </button>
        ))}
      </div>

      <button 
        onClick={onLogout}
        className="mt-4 flex items-center justify-center gap-3 p-5 bg-red-600/10 border border-red-500/20 text-red-500 font-bold rounded-3xl hover:bg-red-600/20 transition-all active:scale-95"
      >
        <LogOut size={20} />
        Log Out
      </button>

      <div className="text-center mt-4">
        <p className="text-[10px] text-neutral-600 uppercase font-bold tracking-[0.2em]">Trip Up Cumilla v2.0.4</p>
      </div>
    </div>
  );
};

export default Profile;
