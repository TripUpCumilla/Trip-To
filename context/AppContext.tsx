
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Tour, Guest, Expense, User } from '../types';

interface AppContextType {
  tours: Tour[];
  guests: Guest[];
  expenses: Expense[];
  addTour: (tour: Omit<Tour, 'id' | 'createdAt' | 'userId'>) => void;
  updateTour: (tour: Tour) => void;
  deleteTour: (id: string) => void;
  addGuest: (guest: Omit<Guest, 'id'>) => void;
  updateGuest: (guest: Guest) => void;
  deleteGuest: (id: string) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode; user: User | null }> = ({ children, user }) => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Load data linked to userId
  useEffect(() => {
    if (user) {
      const storedTours = localStorage.getItem(`tuc_tours_${user.id}`);
      const storedGuests = localStorage.getItem(`tuc_guests_${user.id}`);
      const storedExpenses = localStorage.getItem(`tuc_expenses_${user.id}`);
      
      if (storedTours) setTours(JSON.parse(storedTours));
      if (storedGuests) setGuests(JSON.parse(storedGuests));
      if (storedExpenses) setExpenses(JSON.parse(storedExpenses));
    } else {
      setTours([]);
      setGuests([]);
      setExpenses([]);
    }
  }, [user]);

  // Persist data
  useEffect(() => {
    if (user) {
      localStorage.setItem(`tuc_tours_${user.id}`, JSON.stringify(tours));
      localStorage.setItem(`tuc_guests_${user.id}`, JSON.stringify(guests));
      localStorage.setItem(`tuc_expenses_${user.id}`, JSON.stringify(expenses));
    }
  }, [tours, guests, expenses, user]);

  const addTour = (data: Omit<Tour, 'id' | 'createdAt' | 'userId'>) => {
    if (!user) return;
    const newTour: Tour = {
      ...data,
      id: crypto.randomUUID(),
      userId: user.id,
      createdAt: new Date().toISOString()
    };
    setTours(prev => [newTour, ...prev]);
  };

  const updateTour = (updatedTour: Tour) => {
    setTours(prev => prev.map(t => t.id === updatedTour.id ? updatedTour : t));
  };

  const deleteTour = (id: string) => {
    setTours(prev => prev.filter(t => t.id !== id));
    setGuests(prev => prev.filter(g => g.tourId !== id));
    setExpenses(prev => prev.filter(e => e.tourId !== id));
  };

  const addGuest = (data: Omit<Guest, 'id'>) => {
    const newGuest: Guest = { ...data, id: crypto.randomUUID() };
    setGuests(prev => [...prev, newGuest]);
  };

  const updateGuest = (updatedGuest: Guest) => {
    setGuests(prev => prev.map(g => g.id === updatedGuest.id ? updatedGuest : g));
  };

  const deleteGuest = (id: string) => {
    setGuests(prev => prev.filter(g => g.id !== id));
  };

  const addExpense = (data: Omit<Expense, 'id'>) => {
    const newExpense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses(prev => [...prev, newExpense]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  return (
    <AppContext.Provider value={{ 
      tours, guests, expenses, 
      addTour, updateTour, deleteTour,
      addGuest, updateGuest, deleteGuest,
      addExpense, deleteExpense 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
