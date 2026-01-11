
import React, { useState } from 'react';
import { User } from '../types';
import { Mail, Smartphone, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<'PHONE' | 'GMAIL'>('GMAIL');
  const [loading, setLoading] = useState(false);

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a delay
    setTimeout(() => {
      onLogin({
        id: 'user_123',
        email: 'host@tuc.com',
        displayName: 'TUC Admin',
        photoURL: 'https://picsum.photos/seed/admin/200'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-black relative p-8">
        <div className="flex-1 flex flex-col justify-center items-center gap-10">
            {/* Logo area */}
            <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-red-600 rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_40px_rgba(220,38,38,0.4)] rotate-12">
                    <span className="text-white text-4xl font-black -rotate-12">TUC</span>
                </div>
                <div className="text-center">
                    <h1 className="text-4xl font-black text-white tracking-tighter">Trip Up<br/><span className="text-red-600">Cumilla</span></h1>
                    <p className="text-neutral-500 text-xs mt-2 font-medium tracking-widest uppercase italic">Your Premium Travel Partner</p>
                </div>
            </div>

            {/* Selection */}
            <div className="w-full flex flex-col gap-4 max-w-xs">
                <div className="flex p-1.5 bg-neutral-900 rounded-2xl border border-neutral-800">
                    <button 
                        onClick={() => setMethod('GMAIL')}
                        className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${method === 'GMAIL' ? 'bg-neutral-800 text-white shadow-lg' : 'text-neutral-500'}`}
                    >
                        Gmail Login
                    </button>
                    <button 
                        onClick={() => setMethod('PHONE')}
                        className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${method === 'PHONE' ? 'bg-neutral-800 text-white shadow-lg' : 'text-neutral-500'}`}
                    >
                        Mobile OTP
                    </button>
                </div>

                <form onSubmit={handleSimulateLogin} className="flex flex-col gap-4 animate-in fade-in duration-300">
                    {method === 'GMAIL' ? (
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-red-500 transition-colors" size={20} />
                            <input 
                                type="email" 
                                placeholder="example@gmail.com" 
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                            />
                        </div>
                    ) : (
                        <div className="relative group">
                            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-red-500 transition-colors" size={20} />
                            <input 
                                type="tel" 
                                placeholder="01XXXXXXXXX" 
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
                            />
                        </div>
                    )}
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white py-5 rounded-2xl font-black tracking-wider flex items-center justify-center gap-3 shadow-[0_15px_30px_rgba(220,38,38,0.2)] active:scale-95 transition-all"
                    >
                        {loading ? 'AUTHENTICATING...' : (
                            <>
                                CONTINUE <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>

        <div className="py-6 flex flex-col items-center gap-2 opacity-40">
            <div className="flex items-center gap-2 text-[10px] text-white font-bold tracking-widest uppercase">
                <ShieldCheck size={14} className="text-emerald-500" /> Secured by Firebase
            </div>
            <p className="text-[10px] text-neutral-600 text-center px-8">By continuing, you agree to TUC's Terms of Service and Privacy Policy.</p>
        </div>
    </div>
  );
};

export default AuthScreen;
