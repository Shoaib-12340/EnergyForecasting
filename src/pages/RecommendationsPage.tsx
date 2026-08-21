import React, { useEffect, useState } from 'react';
import {
  Lightbulb,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  PiggyBank,
  TrendingDown,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { apiService } from '../services/api';
import { Recommendation } from '../types';
import { RecommendationCard } from '../components/recommendations/RecommendationCard';
import { SavingsSummaryCard } from '../components/recommendations/SavingsSummaryCard';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { useNotification } from '../context/NotificationContext';

export const RecommendationsPage: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'applied' | 'dismissed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  const { addToast } = useNotification();

  const loadRecommendations = async () => {
    try {
      const recs = await apiService.getRecommendations();
      setRecommendations(recs);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const handleApply = async (id: string) => {
    try {
      const updated = await apiService.updateRecommendationStatus(id, 'applied');
      setRecommendations((prev) => prev.map((r) => (r.id === id ? updated : r)));
      addToast({
        title: 'Action Implemented',
        message: 'Recommendation marked as applied! Realized savings updated.',
        type: 'success',
      });
    } catch (e) {
      addToast({
        title: 'Update Failed',
        message: 'Could not update recommendation status.',
        type: 'error',
      });
    }
  };

  const handleDismiss = async (id: string) => {
    try {
      const updated = await apiService.updateRecommendationStatus(id, 'dismissed');
      setRecommendations((prev) => prev.map((r) => (r.id === id ? updated : r)));
      addToast({
        title: 'Recommendation Dismissed',
        message: 'You can restore dismissed items at any time.',
        type: 'info',
      });
    } catch (e) {
      addToast({
        title: 'Update Failed',
        message: 'Could not dismiss recommendation.',
        type: 'error',
      });
    }
  };

  const handleReactivate = async (id: string) => {
    try {
      const updated = await apiService.updateRecommendationStatus(id, 'active');
      setRecommendations((prev) => prev.map((r) => (r.id === id ? updated : r)));
      addToast({
        title: 'Recommendation Reactivated',
        message: 'Recommendation is now active in your queue.',
        type: 'success',
      });
    } catch (e) {
      addToast({
        title: 'Update Failed',
        message: 'Could not reactivate recommendation.',
        type: 'error',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={4} />
      </div>
    );
  }

  // Filter recommendations
  const filtered = recommendations.filter((r) => {
    if (activeTab !== 'all' && r.status !== activeTab) return false;
    if (selectedCategory !== 'all' && r.category !== selectedCategory) return false;
    if (selectedSeverity !== 'all' && r.severity !== selectedSeverity) return false;
    return true;
  });

  const activeCount = recommendations.filter((r) => r.status === 'active').length;
  const appliedCount = recommendations.filter((r) => r.status === 'applied').length;
  const dismissedCount = recommendations.filter((r) => r.status === 'dismissed').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner and Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Intelligent Energy-Saving Recommendations
                </h2>
                <p className="text-xs text-slate-500">
                  Data-driven behavioral insights generated from machine learning consumption forecasts
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mt-3">
              EnergyIQ evaluates historical baseline patterns, forecasted grid peak windows (18:00–21:00), and sub-metered appliance draw cycles to highlight immediate efficiency improvements and cost reduction opportunities.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>User Controlled:</strong> All recommendations are advisory. The system assists household decision-making without automatic hardware intervention.
            </span>
          </div>
        </div>

        <div>
          <SavingsSummaryCard recommendations={recommendations} />
        </div>
      </div>

      {/* Filter and Tab Controller */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-medium self-stretch md:self-auto justify-between">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({recommendations.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'active'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setActiveTab('applied')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'applied'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Implemented ({appliedCount})
          </button>
          <button
            onClick={() => setActiveTab('dismissed')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'dismissed'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dismissed ({dismissedCount})
          </button>
        </div>

        {/* Category & Severity Selectors */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs flex-1 sm:flex-initial">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="peak_shifting">Peak Shifting</option>
              <option value="appliance_efficiency">Appliance Efficiency</option>
              <option value="standby_power">Standby Power</option>
              <option value="tariff_optimization">Tariff Optimization</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs flex-1 sm:flex-initial">
            <span className="text-slate-500 font-medium">Severity:</span>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer"
            >
              <option value="all">All Severities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="info">Info</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recommendations Cards List */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No Recommendations Match Your Filter"
          description="There are currently no optimization suggestions matching the selected status, category, or severity criteria."
          actionLabel="Reset Filters"
          onAction={() => {
            setActiveTab('all');
            setSelectedCategory('all');
            setSelectedSeverity('all');
          }}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((rec) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              onApply={handleApply}
              onDismiss={handleDismiss}
              onReactivate={handleReactivate}
            />
          ))}
        </div>
      )}
    </div>
  );
};
