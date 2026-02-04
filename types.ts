export enum ServiceType {
  DESIGN = 'Design',
  FITOUT = 'Fit-out',
  RENOVATION = 'Renovation'
}

export enum Channel {
  INSTAGRAM = 'Instagram',
  GOOGLE = 'Google Ads',
  LINKEDIN = 'LinkedIn',
  REFERRAL = 'Referral'
}

export interface BudgetData {
  month: string; // Format: YYYY-MM
  channel: Channel;
  budgetPlan: number;
  budgetFact: number;
  
  // Technical Leads
  leadsPlan: number;
  leadsFact: number;
  
  // Quality Leads (New)
  qlPlan: number;
  qlFact: number;
  
  currency: string;
}

export interface FunnelMetricRow {
  month: string;
  metric: string; // 'meetings', 'offers'
  value: number;
}

export interface FunnelMetrics {
  techLeads: number;
  qualityLeads: number; // QL
  meetings: number;
  offers: number;
  deals: number;
}

export interface Deal {
  id: string;
  clientName: string;
  signDate: string; // YYYY-MM-DD
  amount: number;
  service: ServiceType;
  leadArrivalDate: string; // YYYY-MM-DD
}

export interface HistoricalData {
  month: string;
  leads: number;
  signed: number;
  avgCycleDays: number;
}

export interface CohortData {
  arrivalMonth: string;
  totalLeads: number;
  closedDeals: number;
}

// Wrapper for the entire dashboard state
export interface DashboardData {
  budget: BudgetData[]; // All months
  funnelRaw: FunnelMetricRow[]; // All months
  deals: Deal[]; // All deals
  history: HistoricalData[];
  cohorts: CohortData[];
}
