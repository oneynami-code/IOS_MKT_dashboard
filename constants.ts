import { BudgetData, Channel, CohortData, Deal, FunnelMetricRow, HistoricalData, ServiceType } from './types';

export const CURRENT_MONTH_NAME = "October 2023";

// 1. Budget & Incoming Flow Data (Multi-month)
export const BUDGET_DATA: BudgetData[] = [
  // October 2023
  { month: '2023-10', channel: Channel.INSTAGRAM, budgetPlan: 15000, budgetFact: 14200, leadsPlan: 40, leadsFact: 45, qlPlan: 15, qlFact: 18, currency: 'AED' },
  { month: '2023-10', channel: Channel.GOOGLE, budgetPlan: 20000, budgetFact: 21500, leadsPlan: 60, leadsFact: 52, qlPlan: 20, qlFact: 15, currency: 'AED' },
  { month: '2023-10', channel: Channel.LINKEDIN, budgetPlan: 8000, budgetFact: 7500, leadsPlan: 15, leadsFact: 18, qlPlan: 8, qlFact: 9, currency: 'AED' },
  
  // September 2023
  { month: '2023-09', channel: Channel.INSTAGRAM, budgetPlan: 15000, budgetFact: 14800, leadsPlan: 40, leadsFact: 42, qlPlan: 15, qlFact: 14, currency: 'AED' },
  { month: '2023-09', channel: Channel.GOOGLE, budgetPlan: 20000, budgetFact: 19500, leadsPlan: 60, leadsFact: 58, qlPlan: 20, qlFact: 22, currency: 'AED' },
  { month: '2023-09', channel: Channel.LINKEDIN, budgetPlan: 8000, budgetFact: 8200, leadsPlan: 15, leadsFact: 14, qlPlan: 8, qlFact: 6, currency: 'AED' },
];

// 2. Funnel Metrics (Rows per month)
export const FUNNEL_RAW: FunnelMetricRow[] = [
  // October
  { month: '2023-10', metric: 'meetings', value: 28 },
  { month: '2023-10', metric: 'offers', value: 18 },
  
  // September
  { month: '2023-09', metric: 'meetings', value: 32 },
  { month: '2023-09', metric: 'offers', value: 20 },
];

// 3. Deals Data
export const DEALS: Deal[] = [
  // Signed October
  { id: '1', clientName: 'Villa Palm Jumeirah', signDate: '2023-10-02', amount: 150000, service: ServiceType.DESIGN, leadArrivalDate: '2023-08-15' },
  { id: '2', clientName: 'Downtown Apt 402', signDate: '2023-10-05', amount: 85000, service: ServiceType.RENOVATION, leadArrivalDate: '2023-09-01' },
  { id: '3', clientName: 'Marina Penthouse', signDate: '2023-10-10', amount: 220000, service: ServiceType.FITOUT, leadArrivalDate: '2023-07-20' },
  { id: '4', clientName: 'Office Space JLT', signDate: '2023-10-12', amount: 45000, service: ServiceType.DESIGN, leadArrivalDate: '2023-10-01' },
  { id: '5', clientName: 'Blue Waters Res', signDate: '2023-10-15', amount: 310000, service: ServiceType.RENOVATION, leadArrivalDate: '2023-06-10' },
  { id: '6', clientName: 'Emaar Beachfront', signDate: '2023-10-18', amount: 120000, service: ServiceType.FITOUT, leadArrivalDate: '2023-09-15' },
  { id: '7', clientName: 'Creek Harbour Villa', signDate: '2023-10-20', amount: 180000, service: ServiceType.DESIGN, leadArrivalDate: '2023-08-05' },
  { id: '8', clientName: 'Business Bay Loft', signDate: '2023-10-22', amount: 95000, service: ServiceType.RENOVATION, leadArrivalDate: '2023-09-28' },
  
  // Signed September
  { id: '9', clientName: 'JBR Apartment', signDate: '2023-09-05', amount: 90000, service: ServiceType.RENOVATION, leadArrivalDate: '2023-08-10' },
  { id: '10', clientName: 'Dubai Hills Villa', signDate: '2023-09-12', amount: 250000, service: ServiceType.DESIGN, leadArrivalDate: '2023-07-15' },
  { id: '11', clientName: 'City Walk Retail', signDate: '2023-09-20', amount: 180000, service: ServiceType.FITOUT, leadArrivalDate: '2023-08-01' },
  { id: '12', clientName: 'Springs Villa', signDate: '2023-09-25', amount: 110000, service: ServiceType.RENOVATION, leadArrivalDate: '2023-08-20' },
  { id: '13', clientName: 'Mudon Townhouse', signDate: '2023-09-28', amount: 130000, service: ServiceType.DESIGN, leadArrivalDate: '2023-08-25' },
];

// 4. Historical Trends
export const HISTORY_STATS: HistoricalData[] = [
  { month: 'May', leads: 80, signed: 5, avgCycleDays: 45 },
  { month: 'Jun', leads: 95, signed: 7, avgCycleDays: 42 },
  { month: 'Jul', leads: 85, signed: 6, avgCycleDays: 48 },
  { month: 'Aug', leads: 110, signed: 9, avgCycleDays: 40 },
  { month: 'Sep', leads: 105, signed: 8, avgCycleDays: 38 },
  { month: 'Oct', leads: 115, signed: 8, avgCycleDays: 35 },
];

// 4.2 Cohort Analysis
export const COHORT_STATS: CohortData[] = [
  { arrivalMonth: 'May', totalLeads: 80, closedDeals: 12 },
  { arrivalMonth: 'Jun', totalLeads: 95, closedDeals: 15 },
  { arrivalMonth: 'Jul', totalLeads: 85, closedDeals: 8 },
  { arrivalMonth: 'Aug', totalLeads: 110, closedDeals: 10 },
  { arrivalMonth: 'Sep', totalLeads: 105, closedDeals: 5 },
  { arrivalMonth: 'Oct', totalLeads: 115, closedDeals: 1 },
];
