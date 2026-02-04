import React from 'react';
import { HistoricalData, CohortData } from '../types';
import { SectionHeader } from './SectionHeader';
import { BarChart2, TrendingUp } from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  Area
} from 'recharts';

interface HistoricalChartsProps {
  history: HistoricalData[];
  cohorts: CohortData[];
}

export const HistoricalCharts: React.FC<HistoricalChartsProps> = ({ history, cohorts }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Leads vs Signed (Historical) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <SectionHeader 
            title="4.1 Dynamics: Leads vs Signings" 
            subtitle="Historical trend (Absolute values)"
            icon={<TrendingUp size={20} />}
        />
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                    <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend />
                    <Area 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="leads" 
                        name="Total Leads" 
                        fill="#f3f4f6" 
                        stroke="#9ca3af" 
                    />
                    <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="signed" 
                        name="Clients Signed" 
                        stroke="#111827" 
                        strokeWidth={2}
                        dot={{fill: '#111827'}}
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Cohort Effectiveness */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <SectionHeader 
            title="4.2 Cohort Efficiency" 
            subtitle="Deals closed from leads of each month"
            icon={<BarChart2 size={20} />}
        />
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={cohorts} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                    <YAxis dataKey="arrivalMonth" type="category" axisLine={false} tickLine={false} width={50} tick={{fill: '#374151', fontWeight: 500}} />
                    <Tooltip 
                         cursor={{fill: 'transparent'}}
                         contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend />
                    <Bar dataKey="totalLeads" name="Leads Arrived" fill="#e5e7eb" barSize={20} radius={[0, 4, 4, 0]} />
                    <Bar dataKey="closedDeals" name="Deals Closed" fill="#111827" barSize={20} radius={[0, 4, 4, 0]} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
        <div className="mt-4 text-xs text-gray-500">
            This chart shows "month quality". For example, if 100 leads came in May and 12 deals closed, but June had 100 leads and only 2 deals — June leads had quality issues.
        </div>
      </div>
    </div>
  );
};