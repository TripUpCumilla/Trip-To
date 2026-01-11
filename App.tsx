
import React, { useState, useEffect, useMemo } from 'react';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import TourList from './components/TourList';
import TourDetail from './components/TourDetail';
import Reports from './components/Reports';
import Profile from './components/Profile';
import { ViewType, User } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('LOGIN');
  const [user, setUser] = useState<User | null>(null);
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);

  // Persistence check (Simulating Firebase)
  useEffect(() => {
    const savedUser = localStorage.getItem('tuc_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('DASHBOARD');
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('tuc_user', JSON.stringify(u));
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tuc_user');
    setCurrentView('LOGIN');
  };

  const navigateToTourDetail = (id: string) => {
    setSelectedTourId(id);
    setCurrentView('TOUR_DETAIL');
  };

  const renderContent = () => {
    if (currentView === 'LOGIN') {
      return <AuthScreen onLogin={handleLogin} />;
    }

    return (
      <Layout 
        currentView={currentView} 
        setView={setCurrentView} 
        userName={user?.displayName || 'Traveler'}
      >
        {currentView === 'DASHBOARD' && <Dashboard onNavigateTour={navigateToTourDetail} />}
        {currentView === 'TOURS' && <TourList onSelectTour={navigateToTourDetail} />}
        {currentView === 'TOUR_DETAIL' && selectedTourId && (
          <TourDetail tourId={selectedTourId} onBack={() => setCurrentView('TOURS')} />
        )}
        {currentView === 'REPORTS' && <Reports />}
        {currentView === 'PROFILE' && <Profile user={user} onLogout={handleLogout} />}
      </Layout>
    );
  };

  return (
    <AppProvider user={user}>
      <div className="relative min-h-screen bg-black overflow-hidden flex flex-col">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-900/20 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-900/10 blur-[120px] rounded-full animate-pulse delay-700"></div>
        </div>
        
        {/* Full Viewport Container */}
        <div className="relative z-10 w-full flex-1 bg-neutral-950 flex flex-col overflow-hidden">
          {renderContent()}
        </div>
      </div>
    </AppProvider>
  );
};

export default App;
