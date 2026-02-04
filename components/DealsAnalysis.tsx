import React, { useState } from 'react';
import { Deal, ServiceType } from '../types';
import { SectionHeader } from './SectionHeader';
import { Briefcase, CalendarClock } from 'lucide-react';

interface DealsAnalysisProps {
  deals: Deal[];
}

export const DealsAnalysis: React.FC<DealsAnalysisProps> = ({ deals }) => {
  const [activeTab, setActiveTab] = useState<'revenue' | 'cohort'>('revenue');

  // Helper to calculate days diff
  const getDaysDiff = (start: string, end: string) => {
    if (!start || !end) return 0;
    const d1 = new Date(start);
    const d2 = new Date(end);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 0;
    
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  };

  const calculateAvgCycle = () => {
    if (deals.length === 0) return 0;
    const validDeals = deals.filter(d => d.leadArrivalDate && d.signDate);
    if (validDeals.length === 0) return 0;
    
    const totalDays = validDeals.reduce((acc, deal) => acc + getDaysDiff(deal.leadArrivalDate, deal.signDate), 0);
    return Math.round(totalDays / validDeals.length);
  };

  const avgCycle = calculateAvgCycle();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
      <SectionHeader 
        title="3. Deals & Cycles" 
        subtitle="Two accounting views: Finance (Cashflow) and Analysis (Cohorts)"
        icon={<Briefcase size={20} />}
      />

      {/* Tabs */}
      <div className="flex space-x-2 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('revenue')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'revenue' 
              ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Signed this Month (Plan)
        </button>
        <button
          onClick={() => setActiveTab('cohort')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'cohort' 
              ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Cohort Analysis
        </button>
      </div>

      {/* Content */}
      <div className="overflow-x-auto min-h-[300px]">
        {activeTab === 'revenue' ? (
           <div className="animate-fadeIn">
             <div className="mb-4 bg-gray-50 border border-gray-200 p-3 rounded-md text-gray-700 text-sm">
                👉 <strong>Goal:</strong> Tracking current month sales plan execution.
             </div>
             <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs border-y border-gray-200">
                    <tr>
                        <th className="px-4 py-3">Client</th>
                        <th className="px-4 py-3">Service</th>
                        <th className="px-4 py-3">Sign Date</th>
                        <th className="px-4 py-3 text-right">Amount (AED)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {deals.map((deal) => (
                        <tr key={deal.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-900">{deal.clientName}</td>
                            <td className="px-4 py-3">
                                <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                                    {deal.service}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-gray-500">{deal.signDate}</td>
                            <td className="px-4 py-3 text-right font-bold text-gray-900">{deal.amount.toLocaleString()}</td>
                        </tr>
                    ))}
                    <tr className="bg-gray-100 font-bold border-t border-gray-200">
                        <td className="px-4 py-3 text-gray-900" colSpan={3}>Total</td>
                        <td className="px-4 py-3 text-right text-gray-900">{deals.reduce((a, b) => a + b.amount, 0).toLocaleString()}</td>
                    </tr>
                </tbody>
             </table>
           </div>
        ) : (
            <div className="animate-fadeIn">
              <div className="mb-4 bg-gray-50 border border-gray-200 p-3 rounded-md text-gray-700 text-sm flex justify-between items-center">
                <span>👉 <strong>Goal:</strong> Understand lead maturity from previous months.</span>
                <div className="flex items-center gap-2 bg-white px-3 py-1 rounded border border-gray-300">
                     <CalendarClock size={16} className="text-gray-500" />
                     <span className="font-bold text-gray-900">Avg Cycle: {avgCycle} days</span>
                </div>
             </div>
             <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs border-y border-gray-200">
                    <tr>
                        <th className="px-4 py-3">Client</th>
                        <th className="px-4 py-3">Lead Arrival Month</th>
                        <th className="px-4 py-3">Sign Date</th>
                        <th className="px-4 py-3 text-right">Cycle (Days)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {deals.map((deal) => {
                        const days = getDaysDiff(deal.leadArrivalDate, deal.signDate);
                        
                        let arrivalMonth = 'Unknown';
                        if (deal.leadArrivalDate) {
                            const d = new Date(deal.leadArrivalDate);
                            if (!isNaN(d.getTime())) {
                                arrivalMonth = d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
                            }
                        }

                        return (
                            <tr key={deal.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-900">{deal.clientName}</td>
                                <td className="px-4 py-3 text-gray-600 capitalize">{arrivalMonth}</td>
                                <td className="px-4 py-3 text-gray-500">{deal.signDate}</td>
                                <td className="px-4 py-3 text-right">
                                    <span className={`font-bold ${days > 60 ? 'text-gray-400' : 'text-gray-900'}`}>
                                        {days}
                                    </span>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
             </table>
           </div>
        )}
      </div>
    </div>
  );
};