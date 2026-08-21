import {
  ApplianceData,
  DailyEnergyReading,
  DashboardKPIs,
  ForecastPoint,
  ForecastSummary,
  HistoricalRecord,
  HourlyEnergyReading,
  ModelBenchmark,
  Recommendation,
  UserProfile,
  WeeklyEnergyReading,
} from '../types';
import {
  mockAppliances,
  mockDailyReadings7Days,
  mockDailyReadings30Days,
  mockDashboardKPIs,
  mockForecast1Hour,
  mockForecast6Hours,
  mockForecast24Hours,
  mockForecast7Days,
  mockForecastSummaries,
  mockHistoricalRecords,
  mockHourlyReadingsToday,
  mockHouseholds,
  mockModelBenchmarks,
  mockRecommendations,
  mockUserProfile,
  mockWeeklyReadings,
} from '../data/mockData';

// Simulated latency to represent realistic API network behavior
const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Future API Base URL Configuration:
 * When connecting to FastAPI backend later, replace mock returns with fetch / axios requests to:
 * const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
 */

export const apiService = {
  // --- Dashboard Data ---
  async getDashboardData(): Promise<{
    kpis: DashboardKPIs;
    hourlyToday: HourlyEnergyReading[];
    daily7Days: DailyEnergyReading[];
    daily30Days: DailyEnergyReading[];
    appliances: ApplianceData[];
    highestConsumer: ApplianceData;
    topRecommendation: Recommendation;
  }> {
    await delay(350);
    return {
      kpis: { ...mockDashboardKPIs },
      hourlyToday: [...mockHourlyReadingsToday],
      daily7Days: [...mockDailyReadings7Days],
      daily30Days: [...mockDailyReadings30Days],
      appliances: [...mockAppliances],
      highestConsumer: mockAppliances[0],
      topRecommendation: mockRecommendations[0],
    };
  },

  // --- Energy Analysis Data ---
  async getEnergyAnalysis(range: 'today' | '7days' | '30days' | 'weekly' = 'today'): Promise<{
    range: string;
    readings: HourlyEnergyReading[] | DailyEnergyReading[] | WeeklyEnergyReading[];
    stats: {
      totalKWh: number;
      averageKWh: number;
      maxKWh: number;
      minKWh: number;
      peakHoursCount: number;
      avgPeakLoadKWh: number;
      estimatedCost: number;
      carbonKg: number;
    };
  }> {
    await delay(300);

    if (range === 'today') {
      const readings = [...mockHourlyReadingsToday];
      const actuals = readings.map((r) => r.actualKWh);
      const total = actuals.reduce((a, b) => a + b, 0);
      const peaks = readings.filter((r) => r.isPeak);
      return {
        range: 'Today (Hourly)',
        readings,
        stats: {
          totalKWh: parseFloat(total.toFixed(2)),
          averageKWh: parseFloat((total / readings.length).toFixed(2)),
          maxKWh: Math.max(...actuals),
          minKWh: Math.min(...actuals),
          peakHoursCount: peaks.length,
          avgPeakLoadKWh: parseFloat((peaks.reduce((a, b) => a + b.actualKWh, 0) / (peaks.length || 1)).toFixed(2)),
          estimatedCost: parseFloat((total * 0.28).toFixed(2)),
          carbonKg: parseFloat((total * 0.233).toFixed(2)), // ~0.233 kg CO2/kWh
        },
      };
    }

    if (range === '7days') {
      const readings = [...mockDailyReadings7Days];
      const actuals = readings.map((r) => r.actualKWh);
      const total = actuals.reduce((a, b) => a + b, 0);
      return {
        range: 'Last 7 Days',
        readings,
        stats: {
          totalKWh: parseFloat(total.toFixed(2)),
          averageKWh: parseFloat((total / readings.length).toFixed(2)),
          maxKWh: Math.max(...actuals),
          minKWh: Math.min(...actuals),
          peakHoursCount: 7,
          avgPeakLoadKWh: 7.0,
          estimatedCost: parseFloat((total * 0.28).toFixed(2)),
          carbonKg: parseFloat((total * 0.233).toFixed(2)),
        },
      };
    }

    if (range === '30days') {
      const readings = [...mockDailyReadings30Days];
      const actuals = readings.map((r) => r.actualKWh);
      const total = actuals.reduce((a, b) => a + b, 0);
      return {
        range: 'Last 30 Days',
        readings,
        stats: {
          totalKWh: parseFloat(total.toFixed(2)),
          averageKWh: parseFloat((total / readings.length).toFixed(2)),
          maxKWh: Math.max(...actuals),
          minKWh: Math.min(...actuals),
          peakHoursCount: 30,
          avgPeakLoadKWh: 6.9,
          estimatedCost: parseFloat((total * 0.28).toFixed(2)),
          carbonKg: parseFloat((total * 0.233).toFixed(2)),
        },
      };
    }

    const readings = [...mockWeeklyReadings];
    const actuals = readings.map((r) => r.actualKWh);
    const total = actuals.reduce((a, b) => a + b, 0);
    return {
      range: 'Weekly Aggregates',
      readings,
      stats: {
        totalKWh: parseFloat(total.toFixed(2)),
        averageKWh: parseFloat((total / readings.length).toFixed(2)),
        maxKWh: Math.max(...actuals),
        minKWh: Math.min(...actuals),
        peakHoursCount: 20,
        avgPeakLoadKWh: 48.5,
        estimatedCost: parseFloat((total * 0.28).toFixed(2)),
        carbonKg: parseFloat((total * 0.233).toFixed(2)),
      },
    };
  },

  // --- Appliance Analysis Data ---
  async getApplianceData(householdId: string = 'REFIT_HOUSE_02'): Promise<{
    appliances: ApplianceData[];
    householdName: string;
    totalConsumptionKWh: number;
  }> {
    await delay(300);
    const total = mockAppliances.reduce((sum, a) => sum + a.consumptionKWh, 0);
    return {
      appliances: [...mockAppliances],
      householdName: mockHouseholds.find((h) => h.id === householdId)?.name || 'Household 1 (REFIT House 2)',
      totalConsumptionKWh: parseFloat(total.toFixed(2)),
    };
  },

  // --- Forecast Data ---
  async getForecast(
    horizon: '1h' | '6h' | '24h' | '7d' = '24h',
    householdId: string = 'REFIT_HOUSE_02',
    applianceId: string = 'all'
  ): Promise<{
    points: ForecastPoint[];
    summary: ForecastSummary;
    benchmarks: ModelBenchmark[];
  }> {
    await delay(350);

    let points: ForecastPoint[] = mockForecast24Hours;
    if (horizon === '1h') points = mockForecast1Hour;
    if (horizon === '6h') points = mockForecast6Hours;
    if (horizon === '7d') points = mockForecast7Days;

    // If a specific appliance is selected, scale the forecast to that appliance share
    if (applianceId !== 'all') {
      const app = mockAppliances.find((a) => a.id === applianceId);
      const ratio = app ? app.percentage / 100 : 0.25;
      points = points.map((p) => ({
        ...p,
        actualKWh: p.actualKWh !== null ? parseFloat((p.actualKWh * ratio).toFixed(2)) : null,
        predictedKWh: parseFloat((p.predictedKWh * ratio).toFixed(2)),
        lowerBoundKWh: parseFloat((p.lowerBoundKWh * ratio).toFixed(2)),
        upperBoundKWh: parseFloat((p.upperBoundKWh * ratio).toFixed(2)),
      }));
    }

    return {
      points,
      summary: mockForecastSummaries[horizon] || mockForecastSummaries['24h'],
      benchmarks: [...mockModelBenchmarks],
    };
  },

  // --- Recommendations Data ---
  async getRecommendations(): Promise<Recommendation[]> {
    await delay(250);
    return [...mockRecommendations];
  },

  async updateRecommendationStatus(id: string, status: 'applied' | 'dismissed' | 'active'): Promise<Recommendation> {
    await delay(200);
    const target = mockRecommendations.find((r) => r.id === id);
    if (target) {
      target.status = status;
      return { ...target };
    }
    throw new Error('Recommendation not found');
  },

  // --- History Records Data ---
  async getHistoricalRecords(): Promise<HistoricalRecord[]> {
    await delay(300);
    return [...mockHistoricalRecords];
  },

  // --- User Profile & Settings ---
  async getUserProfile(): Promise<UserProfile> {
    await delay(200);
    return { ...mockUserProfile };
  },

  async updateUserProfile(updated: Partial<UserProfile>): Promise<UserProfile> {
    await delay(250);
    Object.assign(mockUserProfile, updated);
    return { ...mockUserProfile };
  },

  // --- Metadata: Households list ---
  async getHouseholds() {
    await delay(150);
    return [...mockHouseholds];
  },
};
