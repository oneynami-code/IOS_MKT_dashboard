import React, { useEffect, useState, useMemo } from 'react';
import { BudgetOverview } from './components/BudgetOverview';
import { QualityFunnel } from './components/QualityFunnel';
import { DealsAnalysis } from './components/DealsAnalysis';
import { HistoricalCharts } from './components/HistoricalCharts';
import { ConfigModal } from './components/ConfigModal';
import { LayoutDashboard, RefreshCw, Server, Settings, Database, Share2, Check, Calendar } from 'lucide-react';
import { fetchDashboardData } from './services/api';
import { DashboardData, FunnelMetrics, Deal, BudgetData } from './types';

const App: React.FC = () => {
  const [rawData, setRawData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);
  const [sheetId, setSheetId] = useState<string>('');
  const [isUsingMockData, setIsUsingMockData] = useState<boolean>(true);
  const [showCopiedTooltip, setShowCopiedTooltip] = useState<boolean>(false);
  
  // Filtering State
  const [selectedPeriod, setSelectedPeriod] = useState<string>('');

  // Initialize
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const urlId = searchParams.get('id');
    const savedId = localStorage.getItem('dashboard_sheet_id');
    const targetId = urlId || savedId || '';

    setSheetId(targetId);
    loadData(targetId, false);
  }, []);

  const loadData = async (id: string, showRefreshState = false) => {
    if (showRefreshState) setIsRefreshing(true);
    else setLoading(true);
    
    const isMock = !id || id === 'PUBLISHED_LINK_ERROR';
    setIsUsingMockData(isMock);

    try {
      const result = await fetchDashboardData(id);
      setRawData(result);
      
      // Determine default period (latest month found in Budget)
      if (result && result.budget.length > 0) {
          const periods = Array.from(new Set(result.budget.map(b => b.month))).sort().reverse();
          if (periods.length > 0) {
              setSelectedPeriod(periods[0]);
          }
      }
    } catch (error: any) {
      console.error("Failed to fetch dashboard data", error);
      if (showRefreshState || !loading) {
          // Check if it's a "silent" error we should ignore or show
          const msg = error.message || "Failed to load data.";
          if (!msg.includes("Failed to fetch")) {
             alert(msg);
          }
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadData(sheetId, true);
  };

  const handleSaveConfig = (newId: string) => {
    setSheetId(newId);
    localStorage.setItem('dashboard_sheet_id', newId);
    
    try {
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.set('id', newId);
        window.history.pushState({}, '', newUrl.toString());
    } catch (e) {
        console.warn("Could not update URL history:", e);
    }

    loadData(newId, false);
  };

  const handleShare = () => {
    if (!sheetId || isUsingMockData) {
        alert("Connect your sheet first to share the link.");
        return;
    }
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('id', sheetId);
    navigator.clipboard.writeText(url.toString()).then(() => {
        setShowCopiedTooltip(true);
        setTimeout(() => setShowCopiedTooltip(false), 2000);
    });
  };

  // --- DERIVED STATE ---
  const availablePeriods = useMemo(() => {
      if (!rawData) return [];
      // Collect unique months from Budget
      const s = new Set(rawData.budget.map(r => r.month));
      return Array.from(s).sort().reverse();
  }, [rawData]);

  const filteredData = useMemo(() => {
      if (!rawData || !selectedPeriod) return null;

      // 1. Filter Budget
      const periodBudget = rawData.budget.filter(r => r.month === selectedPeriod);

      // 2. Filter Funnel Metrics (Aggregation)
      // Tech Leads & QL come from Budget Sums
      const totalTechLeads = periodBudget.reduce((sum, r) => sum + r.leadsFact, 0);
      const totalQL = periodBudget.reduce((sum, r) => sum + r.qlFact, 0);
      
      // Meetings & Offers come from Funnel Sheet filtered by month
      const periodFunnelRows = rawData.funnelRaw.filter(r => r.month === selectedPeriod);
      const meetings = periodFunnelRows.find(r => r.metric.toLowerCase() === 'meetings')?.value || 0;
      const offers = periodFunnelRows.find(r => r.metric.toLowerCase() === 'offers')?.value || 0;

      // Deals: Filter deals signed in this month
      // Assumes signDate format YYYY-MM-DD
      const periodDeals = rawData.deals.filter(d => d.signDate.startsWith(selectedPeriod));
      const dealsCount = periodDeals.length;

      const currentFunnel: FunnelMetrics = {
          techLeads: totalTechLeads,
          qualityLeads: totalQL,
          meetings: meetings,
          offers: offers,
          deals: dealsCount
      };

      return {
          budget: periodBudget,
          funnel: currentFunnel,
          deals: periodDeals,
          history: rawData.history, // Keep full history for charts
          cohorts: rawData.cohorts // Keep full cohorts for charts
      };
  }, [rawData, selectedPeriod]);

  // Format period for display
  const displayPeriod = selectedPeriod 
    ? new Date(selectedPeriod + '-01').toLocaleString('en-US', { month: 'long', year: 'numeric' }) 
    : 'Select Period';


  if (loading && !rawData) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
        <p className="text-gray-500 font-medium">Loading Data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <ConfigModal 
        isOpen={isConfigOpen} 
        onClose={() => setIsConfigOpen(false)} 
        currentSheetId={sheetId}
        onSave={handleSaveConfig}
      />

      {/* Top Navbar */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gray-900 p-2 rounded-lg text-white">
                <LayoutDashboard size={20} />
            </div>
            <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Marketing Dashboard</h1>
                <p className="text-xs text-gray-500 font-medium">ROI & Quality Report</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Period Selector */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5 border border-gray-200">
                <Calendar size={16} className="text-gray-500"/>
                <select 
                    value={selectedPeriod} 
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="bg-transparent text-sm font-bold text-gray-900 outline-none cursor-pointer"
                >
                    {availablePeriods.map(p => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                    {availablePeriods.length === 0 && <option>No Data</option>}
                </select>
            </div>

             {/* Data Source */}
             <button 
                onClick={() => setIsConfigOpen(true)}
                className={`hidden md:flex items-center gap-2 px-3 py-1 rounded-full text-xs border transition-colors ${isUsingMockData ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-white text-gray-900 border-gray-300'}`} 
             >
                {isUsingMockData ? <Database size={12} /> : <Server size={12} />}
                <span>{isUsingMockData ? 'Demo' : 'Live'}</span>
             </button>

             <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>

            <div className="relative">
                <button onClick={handleShare} className="p-2 rounded-full text-gray-600 bg-white hover:bg-gray-100 border border-gray-200">
                    {showCopiedTooltip ? <Check size={20} /> : <Share2 size={20} />}
                </button>
                {showCopiedTooltip && (
                    <div className="absolute top-12 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
                        Link Copied!
                    </div>
                )}
            </div>

            <button onClick={handleRefresh} className={`p-2 rounded-full text-gray-500 hover:bg-gray-100 ${isRefreshing ? 'animate-spin text-gray-900' : ''}`}>
                <RefreshCw size={20} />
            </button>

            <button onClick={() => setIsConfigOpen(true)} className="p-2 rounded-full text-gray-500 hover:bg-gray-100">
                <Settings size={20} />
            </button>
            
            <div className="h-10 w-10 rounded-full bg-gray-200 border-2 border-white shadow-sm flex items-center justify-center text-gray-600 font-bold shrink-0">
                MK
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
        
        {isUsingMockData && (
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex items-start gap-3">
                <div className="p-2 bg-white border border-gray-200 text-gray-600 rounded-full shrink-0">
                    <Database size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 text-sm">Demo Mode</h3>
                    <p className="text-sm text-gray-600 mt-1">
                        Showing data for <strong>{displayPeriod}</strong>. Connect your Google Sheet to see real data.
                    </p>
                </div>
            </div>
        )}

        {filteredData ? (
            <>
                {/* Section 1: Facts & Budget */}
                <section>
                    <BudgetOverview data={filteredData.budget} />
                </section>

                {/* Section 2: Core Funnel (KPI) */}
                <section>
                    <QualityFunnel metrics={filteredData.funnel} />
                </section>

                {/* Section 3 & Cycle: Deals */}
                <section>
                    <DealsAnalysis deals={filteredData.deals} />
                </section>

                {/* Section 4 & 5: Analytics & History */}
                <section>
                    <HistoricalCharts history={filteredData.history} cohorts={filteredData.cohorts} />
                </section>
            </>
        ) : (
            <div className="text-center py-20 text-gray-500">
                No data available for the selected period.
            </div>
        )}
      </main>
    </div>
  );
};

export default App;