import React, { useEffect, useState } from 'react';
import {
  Zap,
  TrendingUp,
  Utensils,
  Clock,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { apiService } from '../services/api';
import { DashboardKPIs, HourlyEnergyReading, DailyEnergyReading, ApplianceData, Recommendation } from '../types';
import { StatCard } from '../components/common/StatCard';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { EnergyLineChart } from '../components/charts/EnergyLineChart';
import { ApplianceBarChart } from '../components/charts/ApplianceBarChart';
import { ApplianceDonutChart } from '../components/charts/ApplianceDonutChart';
import { HighestConsumerCard } from '../components/dashboard/HighestConsumerCard';
import { PeakUsageCard } from '../components/dashboard/PeakUsageCard';
import { QuickRecommendationCard } from '../components/dashboard/QuickRecommendationCard';
import { TariffStatusCard } from '../components/dashboard/TariffStatusCard';
import { useNotification } from '../context/NotificationContext';

export const DashboardPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [hourlyToday, setHourlyToday] = useState<HourlyEnergyReading[]>([]);
  const [daily7Days, setDaily7Days] = useState<DailyEnergyReading[]>([]);
  const [daily30Days, setDaily30Days] = useState<DailyEnergyReading[]>([]);
  const [appliances, setAppliances] = useState<ApplianceData[]>([]);
  const [highestConsumer, setHighestConsumer] = useState<ApplianceData | null>(null);
  const [topRecommendation, setTopRecommendation] = useState<Recommendation | null>(null);
  const [applianceView, setApplianceView] = useState<'bar' | 'donut'>('bar');

  const { addToast } = useNotification();

  const loadData = async (showToast: boolean = false) => {
    try {
      const data = await apiService.getDashboardData();
      setKpis(data.kpis);
      setHourlyToday(data.hourlyToday);
      setDaily7Days(data.daily7Days);
      setDaily30Days(data.daily30Days);
      setAppliances(data.appliances);
      setHighestConsumer(data.highestConsumer);
      setTopRecommendation(data.topRecommendation);

      if (showToast) {
        addToast({
          title: 'Dashboard Refreshed',
          message: 'Synced latest energy telemetry and ML predictions.',
          type: 'success',
        });
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      addToast({
        title: 'Sync Error',
        message: 'Could not load energy telemetry.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    loadData(true);
  };

  if (isLoading || !kpis || !highestConsumer || !topRecommendation) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-6 bg-slate-200 rounded w-48 animate-pulse" />
          <div className="h-8 bg-slate-200 rounded w-24 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <LoadingSkeleton type="card" count={4} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LoadingSkeleton type="chart" />
          </div>
          <div>
            <LoadingSkeleton type="card" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner & Refresh Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Household Live Energy Telemetry
              </h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100/80 text-emerald-800 border border-emerald-300/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Sub-metering
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Household 1 (REFIT House 2) • Active power sampled at sub-second resolution
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            isLoading={isRefreshing}
            leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />}
            onClick={handleManualRefresh}
          >
            Refresh Data
          </Button>
        </div>
      </div>

      {/* 1. TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Consumption */}
        <StatCard
          title="Total Consumption"
          value={kpis.totalConsumptionKWh}
          unit="kWh"
          change={{
            value: kpis.totalConsumptionChangePct,
            period: 'yesterday',
            isPositiveGood: false,
          }}
          icon={<Zap className="w-4 h-4 text-emerald-600" />}
          highlightColor="emerald"
        />

        {/* KPI 2: Predicted Consumption */}
        <StatCard
          title="Predicted Consumption"
          value={kpis.predictedConsumptionKWh}
          unit="kWh"
          change={{
            value: kpis.predictedConsumptionChangePct,
            period: 'baseline model',
            isPositiveGood: false,
          }}
          icon={<TrendingUp className="w-4 h-4 text-sky-600" />}
          badgeText="ML Model: XGBoost"
          badgeVariant="blue"
          highlightColor="blue"
        />

        {/* KPI 3: Highest Consumer */}
        <StatCard
          title="Highest Consumer"
          value={kpis.highestConsumerName}
          unit={`(${kpis.highestConsumerKWh} kWh)`}
          subtitle={`${kpis.highestConsumerSharePct}% of household electricity`}
          icon={<Utensils className="w-4 h-4 text-amber-600" />}
          badgeText={`${kpis.highestConsumerSharePct}% Share`}
          badgeVariant="amber"
          highlightColor="amber"
        />

        {/* KPI 4: Peak Usage Window */}
        <StatCard
          title="Predicted Peak Period"
          value={kpis.peakPeriodRange}
          subtitle="Higher evening consumption expected"
          icon={<Clock className="w-4 h-4 text-rose-600" />}
          badgeText="High Tariff Window"
          badgeVariant="rose"
          highlightColor="rose"
        />
      </div>

      {/* 2. MAIN CONSUMPTION CHART & PEAK CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Energy Consumption Line/Area Chart */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <EnergyLineChart
              hourlyData={hourlyToday}
              daily7DaysData={daily7Days}
              daily30DaysData={daily30Days}
              initialRange="today"
            />
          </Card>
        </div>

        {/* Peak Usage Dedicated Card */}
        <div>
          <PeakUsageCard
            peakPeriod={kpis.peakPeriodRange}
            description={kpis.peakPeriodAlert}
          />
        </div>
      </div>

      {/* 3. APPLIANCE BREAKDOWN, HIGHEST CONSUMER & QUICK RECOMMENDATION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appliance Consumption Section */}
        <div className="lg:col-span-2">
          <Card
            title="Appliance-Wise Consumption"
            subtitle="Sub-metered breakdown across active channels"
            action={
              <div className="inline-flex p-0.5 bg-slate-100 rounded-lg border border-slate-200 text-xs">
                <button
                  onClick={() => setApplianceView('bar')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    applianceView === 'bar'
                      ? 'bg-white text-emerald-700 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Bar Chart
                </button>
                <button
                  onClick={() => setApplianceView('donut')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    applianceView === 'donut'
                      ? 'bg-white text-emerald-700 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Donut Share
                </button>
              </div>
            }
          >
            {applianceView === 'bar' ? (
              <ApplianceBarChart appliances={appliances} />
            ) : (
              <ApplianceDonutChart appliances={appliances} totalKWh={kpis.totalConsumptionKWh} />
            )}
          </Card>
        </div>

        {/* Highest Consumer Dedicated Card */}
        <div>
          <HighestConsumerCard appliance={highestConsumer} />
        </div>
      </div>

      {/* 4. PROMINENT RECOMMENDATION SECTION & TARIFF STATUS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <QuickRecommendationCard recommendation={topRecommendation} />
        </div>
        <div>
          <TariffStatusCard
            tariffRate={kpis.currentTariffRate}
            monthlyCost={kpis.estimatedMonthlyCost}
            carbonSavedKg={kpis.carbonSavedKg}
          />
        </div>
      </div>
    </div>
  );
};
