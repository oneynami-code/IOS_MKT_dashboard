import { DashboardData, BudgetData, FunnelMetricRow, Deal, HistoricalData, CohortData, ServiceType, Channel } from '../types';
import { 
  BUDGET_DATA, 
  FUNNEL_RAW, 
  DEALS, 
  HISTORY_STATS, 
  COHORT_STATS
} from '../constants';

// We use encodeURIComponent to safely handle sheet names
const BASE_URL_TEMPLATE = (id: string, sheetName: string) => 
  `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;

export const extractSheetId = (urlOrId: string): string | null => {
    if (!urlOrId) return null;
    if (urlOrId.includes('/e/2PACX-')) return 'PUBLISHED_LINK_ERROR';

    const match = urlOrId.match(/\/d\/([a-zA-Z0-9-_]{15,})/);
    if (match && match[1]) return match[1];

    if (urlOrId.length > 20 && !urlOrId.includes('/')) return urlOrId;
    return null;
};

// Helper: Simple CSV Parser
const parseCSV = (text: string) => {
  const rows = text.split('\n').filter(r => r.trim() !== '');
  if (rows.length === 0) return [];

  // Remove quotes from headers
  const headers = rows[0].split(',').map(h => h.replace(/"/g, '').trim());
  
  return rows.slice(1).map(row => {
    // Robust split: Split by comma ONLY if it's not inside quotes
    // This regex looks for a comma that is followed by an even number of quotes
    const splitValues = row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    
    return headers.reduce((acc, header, index) => {
      let val = splitValues[index] ? splitValues[index].trim() : '';
      
      // Remove surrounding quotes if present
      if (val.startsWith('"') && val.endsWith('"')) {
          val = val.slice(1, -1);
      }
      // Handle double quotes escaped as ""
      val = val.replace(/""/g, '"');

      // Try to convert to number if possible
      // Remove commas from numbers (e.g. "1,000") before parsing
      const cleanVal = val.replace(/,/g, '');
      
      if (
          !isNaN(Number(cleanVal)) && 
          cleanVal !== '' && 
          !header.toLowerCase().includes('date') && 
          !header.toLowerCase().includes('month') &&
          !val.includes('-') // Prevent dates like 2023-10 from becoming math
      ) {
          acc[header] = Number(cleanVal);
      } else {
          acc[header] = val;
      }
      return acc;
    }, {} as any);
  });
};

const fetchSheetData = async (sheetId: string, sheetName: string) => {
  try {
    const url = BASE_URL_TEMPLATE(sheetId, sheetName);
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const text = await response.text();

    if (text.toLowerCase().includes('<!doctype html>') || text.toLowerCase().includes('<html')) {
        throw new Error(`Sheet "${sheetName}" is unavailable. Check: 1) Sheet Names (Budget, Funnel...), 2) Is it Published (File->Share->Publish to web).`);
    }

    return parseCSV(text);
  } catch (error: any) {
    console.warn(`Failed to load sheet "${sheetName}":`, error.message);
    throw error;
  }
};

export const fetchDashboardData = async (sheetId?: string): Promise<DashboardData> => {
  if (!sheetId || sheetId === 'PUBLISHED_LINK_ERROR') {
      console.log("Using Mock Data");
      return new Promise(resolve => {
          setTimeout(() => resolve({
            budget: BUDGET_DATA,
            funnelRaw: FUNNEL_RAW,
            deals: DEALS,
            history: HISTORY_STATS,
            cohorts: COHORT_STATS
          }), 800);
      });
  }

  try {
    // Fetch all sheets in parallel
    const [budgetRaw, funnelRaw, dealsRaw, historyRaw, cohortsRaw] = await Promise.all([
      fetchSheetData(sheetId, 'Budget'),
      fetchSheetData(sheetId, 'Funnel'),
      fetchSheetData(sheetId, 'Deals'),
      fetchSheetData(sheetId, 'History'),
      fetchSheetData(sheetId, 'Cohorts')
    ]);

    // --- Transform Logic ---

    // 1. Budget
    const budget: BudgetData[] = budgetRaw.map((r: any) => ({
      month: r.Month || '2023-10', // Default if missing
      channel: r.Channel as Channel,
      budgetPlan: Number(r.BudgetPlan) || 0,
      budgetFact: Number(r.BudgetFact) || 0,
      leadsPlan: Number(r.LeadsPlan) || Number(r.TechLeadsPlan) || 0,
      leadsFact: Number(r.LeadsFact) || Number(r.TechLeadsFact) || 0,
      qlPlan: Number(r.QLeadsPlan) || Number(r.QualityLeadsPlan) || 0,
      qlFact: Number(r.QLeadsFact) || Number(r.QualityLeadsFact) || 0,
      currency: r.Currency || 'AED'
    }));

    // 2. Funnel (Raw rows)
    const funnel: FunnelMetricRow[] = funnelRaw.map((r: any) => ({
      month: r.Month || '2023-10',
      metric: r.Metric || '',
      value: Number(r.Value) || 0
    }));

    // 3. Deals
    const deals: Deal[] = dealsRaw.map((r: any, idx: number) => ({
        id: String(idx),
        clientName: r.ClientName || 'Unknown',
        signDate: r.SignDate || '', 
        amount: Number(r.Amount) || 0,
        service: (r.Service as ServiceType) || ServiceType.DESIGN,
        leadArrivalDate: r.LeadArrivalDate || ''
    }));

    // 4. History
    const history: HistoricalData[] = historyRaw.map((r: any) => ({
        month: r.Month || '',
        leads: Number(r.Leads) || 0,
        signed: Number(r.Signed) || 0,
        avgCycleDays: Number(r.AvgCycleDays) || 0
    }));

    // 5. Cohorts
    const cohorts: CohortData[] = cohortsRaw.map((r: any) => ({
        arrivalMonth: r.ArrivalMonth || '',
        totalLeads: Number(r.TotalLeads) || 0,
        closedDeals: Number(r.ClosedDeals) || 0
    }));

    return {
      budget,
      funnelRaw: funnel,
      deals,
      history,
      cohorts
    };

  } catch (error: any) {
    console.error("Error fetching Google Sheets data:", error);
    throw new Error(error.message || "Failed to load data");
  }
};