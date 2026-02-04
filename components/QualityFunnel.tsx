import React from 'react';
import { FunnelMetrics } from '../types';
import { SectionHeader } from './SectionHeader';
import { Filter, ArrowRight, Users, FileText, CheckCircle } from 'lucide-react';

interface QualityFunnelProps {
  metrics: FunnelMetrics;
}

export const QualityFunnel: React.FC<QualityFunnelProps> = ({ metrics }) => {
  // Calculate Conversion Rates based on QL
  const qlToMeeting = metrics.qualityLeads > 0 ? Math.round((metrics.meetings / metrics.qualityLeads) * 100) : 0;
  const qlToOffer = metrics.qualityLeads > 0 ? Math.round((metrics.offers / metrics.qualityLeads) * 100) : 0;
  const qlToDeal = metrics.qualityLeads > 0 ? Math.round((metrics.deals / metrics.qualityLeads) * 100) : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <SectionHeader 
        title="2. Quality Leads & Conversions" 
        subtitle="Key Focus: Progression from QL to Revenue"
        icon={<Filter size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Step 1: Quality Leads */}
        <div className="relative p-6 bg-gray-50 rounded-xl border border-gray-200 flex flex-col items-center text-center">
            <div className="p-3 bg-white border border-gray-200 text-gray-900 rounded-full mb-3">
                <Users size={20} />
            </div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Quality Leads (QL)</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">{metrics.qualityLeads}</p>
            <div className="absolute top-1/2 -right-3 hidden lg:block text-gray-300 z-10 bg-white rounded-full border border-gray-100 p-1">
                <ArrowRight size={16} />
            </div>
        </div>

        {/* Step 2: Meetings */}
        <div className="relative p-6 bg-white rounded-xl border border-gray-200 flex flex-col items-center text-center shadow-sm">
             <div className="p-3 bg-gray-100 text-gray-900 rounded-full mb-3">
                <Users size={20} />
            </div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Meetings</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">{metrics.meetings}</p>
            <div className="mt-3 px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded">
                {qlToMeeting}% (QL → Mtg)
            </div>
             <div className="absolute top-1/2 -right-3 hidden lg:block text-gray-300 z-10 bg-white rounded-full border border-gray-100 p-1">
                <ArrowRight size={16} />
            </div>
        </div>

        {/* Step 3: Offers */}
        <div className="relative p-6 bg-white rounded-xl border border-gray-200 flex flex-col items-center text-center shadow-sm">
            <div className="p-3 bg-gray-100 text-gray-900 rounded-full mb-3">
                <FileText size={20} />
            </div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Offers</h3>
            <p className="text-4xl font-bold text-gray-900 mt-2">{metrics.offers}</p>
            <div className="mt-3 px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded">
                {qlToOffer}% (QL → Offer)
            </div>
            <div className="absolute top-1/2 -right-3 hidden lg:block text-gray-300 z-10 bg-white rounded-full border border-gray-100 p-1">
                <ArrowRight size={16} />
            </div>
        </div>

        {/* Step 4: Deals */}
        <div className="relative p-6 bg-gray-900 rounded-xl border border-gray-900 flex flex-col items-center text-center text-white">
            <div className="p-3 bg-gray-800 text-white rounded-full mb-3 border border-gray-700">
                <CheckCircle size={20} />
            </div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Deals (Revenue)</h3>
            <p className="text-4xl font-bold text-white mt-2">{metrics.deals}</p>
            <div className="mt-3 px-3 py-1 bg-white text-gray-900 text-xs font-bold rounded">
                {qlToDeal}% (QL → Deal)
            </div>
        </div>
      </div>
    </div>
  );
};