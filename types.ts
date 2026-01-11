
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export interface Tour {
  id: string;
  userId: string;
  name: string;
  date: string;
  hostName: string;
  totalSeats: number;
  description: string;
  createdAt: string;
}

export interface Guest {
  id: string;
  tourId: string;
  name: string;
  mobile: string;
  seatNumber: string;
  paidAmount: number;
  paymentStatus: 'Paid' | 'Partial' | 'Unpaid';
}

export interface Expense {
  id: string;
  tourId: string;
  category: 'Transport' | 'Hotel' | 'Food' | 'Guide' | 'Other';
  amount: number;
  note: string;
}

export type ViewType = 'DASHBOARD' | 'TOURS' | 'TOUR_DETAIL' | 'REPORTS' | 'PROFILE' | 'LOGIN';

export interface AppState {
  user: User | null;
  tours: Tour[];
  guests: Guest[];
  expenses: Expense[];
  currentTourId: string | null;
  view: ViewType;
}
