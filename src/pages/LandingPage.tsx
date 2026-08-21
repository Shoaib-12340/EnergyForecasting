import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  TrendingUp,
  Cpu,
  BarChart3,
  Lightbulb,
  ShieldCheck,
  ArrowRight,
  Database,
  CheckCircle2,
  Clock,
  Layers,
  Activity,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Layers className="w-6 h-6 text-emerald-600" />,
      title: 'Appliance-Level Monitoring',
      description:
        'Sub-metered granular visibility into high-load household appliances including dishwashers, refrigerators, washing machines, and HVAC units.',
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      title: 'Energy Forecasting',
      description:
        'Machine Learning algorithms forecast forward-looking consumption across multiple horizons: 1-hour, 6-hour, 24-hour, and 7-day intervals.',
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-600" />,
      title: 'Peak Usage Detection',
      description:
        'Automated detection of anticipated peak demand windows to safeguard household budgets against surge and time-of-use tariff spikes.',
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-emerald-600" />,
      title: 'Smart Recommendations',
      description:
        'Actionable load-shifting insights and behavioral advice to reduce waste without requiring invasive automated hardware interventions.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-sky-600" />,
      title: 'Historical Analysis',
      description:
        'Audit previous electricity patterns, evaluate forecast accuracy with MAE/RMSE metrics, and track realized cost savings over time.',
    },
    {
      icon: <Activity className="w-6 h-6 text-emerald-600" />,
      title: 'Interactive Dashboard',
      description:
        'A clean, responsive analytics interface built for intuitive data exploration and university major project research evaluation.',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Collect Energy Data',
      desc: 'Ingests sub-metered active power channels from the REFIT electrical dataset and household smart meters.',
    },
    {
      step: '02',
      title: 'Analyze Consumption',
      desc: 'Extracts base loads, operational cycles, and time-of-day usage signatures across connected household appliances.',
    },
    {
      step: '03',
      title: 'Forecast Future Usage',
      desc: 'Machine Learning models (XGBoost, LSTM) predict forward electricity load curves with 95% confidence intervals.',
    },
    {
      step: '04',
      title: 'Identify Peak Periods',
      desc: 'Identifies critical surge intervals (e.g. 18:00 – 21:00) where grid demand and electricity rates peak.',
    },
    {
      step: '05',
      title: 'Provide Recommendations',
      desc: 'Generates non-intrusive, prioritized operational recommendations to optimize energy expenditure and carbon footprint.',
    },
  ];

  const techStack = [
    {
      name: 'React 19 & Vite',
      type: 'Frontend Application',
      status: 'Implemented',
      statusColor: 'emerald',
      desc: 'Component-based responsive dashboard with Tailwind CSS & Recharts visualization.',
    },
    {
      name: 'Python & ML Models',
      type: 'Forecasting Engine',
      status: 'Target Pipeline',
      statusColor: 'blue',
      desc: 'XGBoost, LightGBM, LSTM, and Prophet regression models trained on REFIT dataset.',
    },
    {
      name: 'FastAPI',
      type: 'Backend REST API',
      status: 'Target Architecture',
      statusColor: 'blue',
      desc: 'High-performance asynchronous endpoints to serve forecasts and appliance telemetry.',
    },
    {
      name: 'PostgreSQL & TimescaleDB',
      type: 'Time-Series Database',
      status: 'Target Database',
      statusColor: 'slate',
      desc: 'Optimized relational storage for high-frequency smart meter readings and event logs.',
    },
    {
      name: 'Microsoft Azure',
      type: 'Cloud Deployment',
      status: 'Target Cloud',
      statusColor: 'purple',
      desc: 'Containerized hosting with scalable cloud compute for scheduled batch model inference.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-emerald-50/40 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 border border-emerald-300/60 text-emerald-800 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>University Major Project Demonstration</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Smart Energy Forecasting & <span className="text-emerald-600">Optimization</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Monitor your energy consumption, understand appliance usage, forecast future demand, and discover opportunities to reduce unnecessary energy consumption.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/register')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Get Started
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/dashboard')}
                rightIcon={<BarChart3 className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Explore Dashboard
              </Button>
            </div>

            <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> REFIT Dataset Aligned
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> ML-Driven Forecasts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Behavioral Advice
              </span>
            </div>
          </div>

          {/* Architecture Pipeline Visualizer */}
          <div className="mt-14 max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Core System Pipeline
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                From Smart Meter Data to Actionable Recommendations
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-center relative group hover:border-emerald-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2.5 font-bold">
                  <Database className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">1. Energy Data</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  REFIT Appliance Sub-metering & Aggregate Smart Metering
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-center relative group hover:border-sky-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mx-auto mb-2.5 font-bold">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">2. Machine Learning</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  XGBoost, LSTM & Temporal Feature Engineering
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-center relative group hover:border-indigo-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto mb-2.5 font-bold">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">3. Accurate Forecast</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  Multi-horizon predictions with 95% confidence intervals
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-center relative group hover:border-amber-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-2.5 font-bold">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">4. Optimization</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  Peak-shifting guidance & efficiency recommendations
                </p>
              </div>
            </div>

            <div className="mt-6 p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-200/70 text-xs text-slate-700 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>Non-Intrusive Guidance:</strong> The system provides analytical insights and recommendations; it does not automatically manipulate appliance power hardware.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              System Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Engineered for Modern Smart-Home Energy Analytics
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Comprehensive tools designed to decode electricity demand patterns and optimize residential consumption.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200/80 hover:bg-white hover:shadow-md transition-all group"
              >
                <div className="p-3 rounded-xl bg-white border border-slate-200 w-fit mb-4 group-hover:border-emerald-300 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              How the System Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              A 5-stage sequential workflow transforming raw power readings into actionable household savings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black text-emerald-600/30">{step.step}</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-2 mb-1.5">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section id="technology" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Architecture & Future Integrations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Target Technology Stack
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              The frontend is fully decoupled and ready to connect to future backend microservices, machine learning pipelines, and cloud databases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((tech, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-sm font-bold text-slate-900">{tech.name}</h3>
                    <Badge variant={tech.statusColor as any} size="xs">
                      {tech.status}
                    </Badge>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 block mb-2">{tech.type}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/dashboard')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Launch EnergyIQ Dashboard
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
