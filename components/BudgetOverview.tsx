import React from 'react';
import { BudgetData } from '../types';
import { SectionHeader } from './SectionHeader';
import { Wallet, DollarSign } from 'lucide-react';

interface BudgetOverviewProps {
  data: BudgetData[];
}

export const BudgetOverview: React.FC<BudgetOverviewProps> = ({ data }) => {
  const totalBudgetPlan = data.reduce((acc, curr) => acc + curr.budgetPlan, 0);
  const totalBudgetFact = data.reduce((acc, curr) => acc + curr.budgetFact, 0);
  
  const totalLeadsFact = data.reduce((acc, curr) => acc + curr.leadsFact, 0);
  const totalQLFact = data.reduce((acc, curr) => acc + curr.qlFact, 0);

  const avgCPLTech = totalLeadsFact > 0 ? Math.round(totalBudgetFact / totalLeadsFact) : 0;
  const avgCPLQL = totalQLFact > 0 ? Math.round(totalBudgetFact / totalQLFact) : 0;
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <SectionHeader 
        title="1. Budget & Efficiency (CPL)" 
        subtitle="Tracking spend efficiency for Technical vs Quality Leads"
        icon={<Wallet size={20} />}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 flex flex-col justify-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Budget Used</p>
            <div className="flex justify-between items-end mt-3">
                <span className="text-2xl font-bold text-gray-900">{totalBudgetFact.toLocaleString()}</span>
                <span className="text-xs text-gray-500 mb-1 font-medium">Plan: {totalBudgetPlan.toLocaleString()}</span>
            </div>
            <div className="w-full bg-gray-200 h-1.5 mt-3 rounded-full overflow-hidden">
                <div 
                    className="bg-gray-900 h-1.5 rounded-full" 
                    style={{ width: `${Math.min((totalBudgetFact / totalBudgetPlan) * 100, 100)}%` }}
                ></div>
            </div>
         </div>

         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-2">
                 <div className="p-1.5 bg-blue-50 text-blue-600 rounded"><DollarSign size={16}/></div>
                 <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">CPL (Technical)</p>
             </div>
             <p className="text-2xl font-bold text-gray-900">{avgCPLTech} <span className="text-xs font-normal text-gray-500">AED</span></p>
             <p className="text-xs text-gray-400 mt-1">Cost per raw lead</p>
         </div>

         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-2">
                 <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded"><DollarSign size={16}/></div>
                 <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">CPL (Quality)</p>
             </div>
             <p className="text-2xl font-bold text-gray-900">{avgCPLQL} <span className="text-xs font-normal text-gray-500">AED</span></p>
             <p className="text-xs text-gray-400 mt-1">Cost per qualified lead</p>
         </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs">
            <tr>
              <th className="px-4 py-3 border-b border-gray-200 bg-gray-50 sticky left-0 z-10">Channel</th>
              
              <th className="px-4 py-3 border-b border-gray-200 text-right bg-gray-50 border-l border-gray-200">Budget<br/><span className="text-[10px] text-gray-500 font-normal">Fact / Plan</span></th>
              
              <th className="px-4 py-3 border-b border-gray-200 text-right bg-blue-50/50 border-l border-gray-200">Tech Leads<br/><span className="text-[10px] text-gray-500 font-normal">Fact / Plan</span></th>
              <th className="px-4 py-3 border-b border-gray-200 text-right bg-blue-50/50">CPL (Tech)<br/><span className="text-[10px] text-gray-500 font-normal">Fact / Plan</span></th>
              
              <th className="px-4 py-3 border-b border-gray-200 text-right bg-indigo-50/50 border-l border-gray-200">Quality Leads<br/><span className="text-[10px] text-gray-500 font-normal">Fact / Plan</span></th>
              <th className="px-4 py-3 border-b border-gray-200 text-right bg-indigo-50/50">CPL (QL)<br/><span className="text-[10px] text-gray-500 font-normal">Fact / Plan</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row, idx) => {
               const cplTechFact = row.leadsFact > 0 ? Math.round(row.budgetFact / row.leadsFact) : 0;
               const cplTechPlan = row.leadsPlan > 0 ? Math.round(row.budgetPlan / row.leadsPlan) : 0;
               
               const cplQLFact = row.qlFact > 0 ? Math.round(row.budgetFact / row.qlFact) : 0;
               const cplQLPlan = row.qlPlan > 0 ? Math.round(row.budgetPlan / row.qlPlan) : 0;

               return (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-gray-900 sticky left-0 bg-white border-r border-gray-100">{row.channel}</td>
                    
                    {/* Budget */}
                    <td className="px-4 py-3 text-right border-r border-gray-100">
                        <div className="font-bold text-gray-900">{row.budgetFact.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">{row.budgetPlan.toLocaleString()}</div>
                    </td>

                    {/* Tech Leads */}
                    <td className="px-4 py-3 text-right bg-blue-50/10">
                        <div className="font-bold text-gray-900">{row.leadsFact}</div>
                        <div className="text-xs text-gray-400">{row.leadsPlan}</div>
                    </td>
                    <td className="px-4 py-3 text-right bg-blue-50/10 border-r border-gray-100">
                        <div className={`font-bold ${cplTechFact > cplTechPlan * 1.1 ? 'text-red-600' : 'text-gray-900'}`}>
                            {cplTechFact}
                        </div>
                        <div className="text-xs text-gray-400">{cplTechPlan}</div>
                    </td>

                    {/* Quality Leads */}
                    <td className="px-4 py-3 text-right bg-indigo-50/10">
                        <div className="font-bold text-gray-900">{row.qlFact}</div>
                        <div className="text-xs text-gray-400">{row.qlPlan}</div>
                    </td>
                    <td className="px-4 py-3 text-right bg-indigo-50/10">
                        <div className={`font-bold ${cplQLFact > cplQLPlan * 1.1 ? 'text-red-600' : 'text-gray-900'}`}>
                            {cplQLFact}
                        </div>
                        <div className="text-xs text-gray-400">{cplQLPlan}</div>
                    </td>
                </tr>
               );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};