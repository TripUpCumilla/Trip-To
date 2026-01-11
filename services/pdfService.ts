
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Tour, Guest, Expense } from '../types';

// Removed invalid module augmentation which caused error at line 7.
// Using type casting to 'any' for calls to autoTable instead.

export const generateTourPDF = (tour: Tour, guests: Guest[], expenses: Expense[]) => {
  const doc = new jsPDF();
  const collected = guests.reduce((s, g) => s + g.paidAmount, 0);
  const spent = expenses.reduce((s, e) => s + e.amount, 0);

  // Header
  doc.setFillColor(211, 47, 47); // Light deep red
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('TRIP UP CUMILLA (TUC)', 15, 20);
  doc.setFontSize(12);
  doc.text(`Tour: ${tour.name}`, 15, 30);
  doc.text(`Date: ${new Date(tour.date).toDateString()}`, 150, 30);

  // Stats
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.text('Financial Overview', 15, 55);
  doc.setFontSize(10);
  doc.text(`Total Collected: BDT ${collected}`, 15, 65);
  doc.text(`Total Expenses: BDT ${spent}`, 15, 72);
  doc.text(`Net Profit: BDT ${collected - spent}`, 15, 79);

  // Guest List Table
  doc.setFontSize(16);
  doc.text('Guest List', 15, 95);
  // Fix: Cast to any to access autoTable provided by jspdf-autotable
  (doc as any).autoTable({
    startY: 100,
    head: [['#', 'Guest Name', 'Mobile', 'Seat', 'Paid Amount', 'Status']],
    body: guests.map((g, i) => [
      i + 1,
      g.name,
      g.mobile,
      g.seatNumber,
      `BDT ${g.paidAmount}`,
      g.paymentStatus
    ]),
    headStyles: { fillColor: [211, 47, 47] },
    theme: 'grid'
  });

  // Expense List Table
  const finalY = (doc as any).lastAutoTable.cursor.y || 150;
  doc.setFontSize(16);
  doc.text('Expense Breakdown', 15, finalY + 15);
  // Fix: Cast to any to access autoTable provided by jspdf-autotable
  (doc as any).autoTable({
    startY: finalY + 20,
    head: [['Category', 'Amount', 'Note']],
    body: expenses.map(e => [
      e.category,
      `BDT ${e.amount}`,
      e.note
    ]),
    headStyles: { fillColor: [50, 50, 50] },
    theme: 'grid'
  });

  doc.save(`${tour.name}_Report.pdf`);
};

export const generateFullReportPDF = (tours: Tour[], guests: Guest[], expenses: Expense[], dateRange: {start: string, end: string}) => {
  const doc = new jsPDF();
  const totalIncome = guests.reduce((s, g) => s + g.paidAmount, 0);
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);

  doc.setFillColor(0, 0, 0);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(211, 47, 47);
  doc.setFontSize(22);
  doc.text('TUC FINANCIAL STATEMENT', 15, 20);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text(`Range: ${dateRange.start || 'All Time'} to ${dateRange.end || 'Now'}`, 15, 30);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.text('Summary Statistics', 15, 55);
  // Fix: Cast to any to access autoTable provided by jspdf-autotable
  (doc as any).autoTable({
    startY: 65,
    head: [['Tours', 'Total Guests', 'Total Income', 'Total Expense', 'Net Profit']],
    body: [[
      tours.length,
      guests.length,
      `BDT ${totalIncome}`,
      `BDT ${totalSpent}`,
      `BDT ${totalIncome - totalSpent}`
    ]],
    headStyles: { fillColor: [211, 47, 47] }
  });

  doc.setFontSize(16);
  doc.text('Tour List Detail', 15, (doc as any).lastAutoTable.cursor.y + 15);
  // Fix: Cast to any to access autoTable provided by jspdf-autotable
  (doc as any).autoTable({
    startY: (doc as any).lastAutoTable.cursor.y + 20,
    head: [['Tour Name', 'Date', 'Host', 'Revenue', 'Profit']],
    body: tours.map(t => {
      const gList = guests.filter(g => g.tourId === t.id);
      const eList = expenses.filter(e => e.tourId === t.id);
      const rev = gList.reduce((s, g) => s + g.paidAmount, 0);
      const exp = eList.reduce((s, e) => s + e.amount, 0);
      return [t.name, t.date, t.hostName, `BDT ${rev}`, `BDT ${rev - exp}`];
    }),
    headStyles: { fillColor: [50, 50, 50] }
  });

  doc.save(`TUC_Full_Statement.pdf`);
};
