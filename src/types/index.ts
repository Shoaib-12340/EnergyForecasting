export interface HourlyEnergyReading {
  time: string;
  hour: number;
  actualKWh: number;
  predictedKWh?: number;
  baseLoadKWh: number;
  isPeak: boolean;
  cost: number;
}

export interface DailyEnergyReading {
  date: string;
  day: string;
  actualKWh: number;
  predictedKWh: number;
  peakKWh: number;
  offPeakKWh: number;
  cost: number;
}

export interface WeeklyEnergyReading {
  week: string;
  actualKWh: number;
  predictedKWh: number;
  cost: number;
}

export interface ApplianceData {
  id: string;
  name: string;
  category: string;
  consumptionKWh: number;
  percentage: number;
  averageWatts: number;
  peakWatts: number;
  runningHours: number;
  dailyAvgKWh: number;
  rank: number;
  icon: string;
  status: 'active' | 'standby' | 'off';
  currentPowerWatts: number;
  description: string;
  hourlyTrend: { time: string; consumptionWatts: number }[];
}

export interface ForecastPoint {
  time: string;
  timestamp: string;
  actualKWh: number | null;
  predictedKWh: number;
  lowerBoundKWh: number;
  upperBoundKWh: number;
  isPeakPredicted: boolean;
}

export interface ForecastSummary {
  horizon: string;
  expectedConsumptionKWh: number;
  expectedPeakPeriod: string;
  peakProbability: number;
  confidenceScore: number;
  modelName: string;
  modelType: string;
  mae: number;
  rmse: number;
  r2Score: number;
}

export interface ModelBenchmark {
  name: string;
  modelType: string;
  mae: number;
  rmse: number;
  r2: number;
  inferenceTimeMs: number;
  status: 'selected' | 'evaluated' | 'baseline';
  description: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low' | 'info';
  category: 'peak_shifting' | 'appliance_efficiency' | 'standby_power' | 'tariff_optimization';
  appliance?: string;
  potentialSavingsKWh: number;
  potentialSavingsCost: number;
  timeWindow?: string;
  timestamp: string;
  status: 'active' | 'applied' | 'dismissed';
  impact: string;
}

export interface DashboardKPIs {
  totalConsumptionKWh: number;
  totalConsumptionChangePct: number;
  predictedConsumptionKWh: number;
  predictedConsumptionChangePct: number;
  highestConsumerName: string;
  highestConsumerKWh: number;
  highestConsumerSharePct: number;
  peakPeriodRange: string;
  peakPeriodAlert: string;
  currentTariffRate: number;
  estimatedMonthlyCost: number;
  carbonSavedKg: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  householdName: string;
  houseId: string;
  tariffRate: number;
  energyUnit: 'kWh' | 'MWh';
  currency: string;
  notificationsEnabled: boolean;
  peakAlertsEnabled: boolean;
  dailySummaryEnabled: boolean;
}

export interface HistoricalRecord {
  id: string;
  date: string;
  actualKWh: number;
  predictedKWh: number;
  varianceKWh: number;
  errorPct: number;
  cost: number;
  topAppliance: string;
  peakPeriod: string;
  recommendationsCount: number;
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: number;
}
