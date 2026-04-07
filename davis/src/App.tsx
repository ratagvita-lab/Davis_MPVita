import React, { useState } from 'react';
import { Activity, Flame, Target, Users, Dumbbell, TrendingUp, Info, LayoutDashboard, Search, Bell, Menu, User, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { kpiData, recentWorkouts, dashboardInsights } from './data/fitnessData';

import LineChartComponent from './pages/Line';
import PieChartComponent from './pages/Pie';
import BarChartComponent from './pages/Bar';

const sidebarMenu = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Activity, label: 'Analytics' },
  { icon: Target, label: 'Goals' },
  { icon: Users, label: 'Members' },
  { icon: Settings, label: 'Settings' }
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-transparent overflow-hidden text-slate-100">

      {/* Sidebar background overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static glass-panel rounded-none border-t-0 border-b-0 border-l-0 w-72 h-full z-50 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/30">
            <Activity className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Pulse<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Fit</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Main Menu</p>
          {sidebarMenu.map((item, idx) => (
            <button key={idx} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all ${item.active ? 'bg-white/10 text-white shadow-sm border border-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <item.icon size={20} className={item.active ? 'text-indigo-400' : ''} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="glass-panel p-5 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Flame size={64} />
            </div>
            <p className="text-sm font-semibold tracking-wide text-white mb-1 relative z-10">Pro Plan Active</p>
            <p className="text-xs text-gray-400 mb-4 relative z-10">Unlimited analytics insights</p>
            <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-lg shadow-indigo-500/25 transition-all">Upgrade Plan</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* Topbar */}
        <header className="h-20 flex items-center justify-between px-6 lg:px-10 border-b border-white/5 backdrop-blur-md bg-black/10 z-30 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button className="p-2 -ml-2 rounded-lg text-gray-400 hover:text-white lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-64 lg:w-96 focus-within:bg-white/10 focus-within:border-indigo-500/50 transition-all">
              <Search size={18} className="text-gray-500" />
              <input type="text" placeholder="Search members, workouts..." className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-gray-500" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.8)]"></span>
            </button>
            <div className="w-px h-6 bg-white/10"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-tight group-hover:text-indigo-400 transition-colors">Admin</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Manager</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-teal-400 flex items-center justify-center border-2 border-white/10 overflow-hidden shadow-lg shadow-indigo-500/20">
                <User size={20} className="text-white/80" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 hide-scrollbar pb-24">

          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Analytics Overview</h2>
            <p className="text-gray-400 text-sm">Welcome back. Here is your facility's performance today.</p>
          </motion.div>

          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <KPICard title="Total Members" value={kpiData.totalUsers.toLocaleString()} icon={<Users size={22} className="text-indigo-400" />} trend="+12% this month" delay={0.1} />
            <KPICard title="Avg. Duration" value={`${kpiData.avgWorkoutDuration} min`} icon={<Activity size={22} className="text-pink-400" />} trend="Steady output" delay={0.2} />
            <KPICard title="Calories Burned" value={kpiData.totalCaloriesBurned.toLocaleString()} icon={<Flame size={22} className="text-orange-400" />} trend="+5% vs last month" delay={0.3} />
            <KPICard title="Goal Completion" value={`${kpiData.goalCompletionRate}%`} icon={<Target size={22} className="text-teal-400" />} trend="+2.4% today" delay={0.4} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* Modular Area Chart */}
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="glass-panel p-6 lg:p-8 lg:col-span-2 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-pink-500/10 transition-colors duration-700"></div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div>
                  <h2 className="text-xl font-bold text-white">Calories Trend</h2>
                  <p className="text-xs text-gray-400 mt-1">Daily energy expenditure over the week</p>
                </div>
                <div className="p-2.5 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <Flame className="text-pink-400" size={18} />
                </div>
              </div>
              <div className="h-72 w-full relative z-10">
                <LineChartComponent />
              </div>
            </motion.div>

            {/* Modular Pie Chart */}
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }} className="glass-panel p-6 lg:p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-teal-500/10 transition-colors duration-700"></div>
              <div className="flex items-center justify-between mb-2 relative z-10">
                <div>
                  <h2 className="text-xl font-bold text-white">Workout Types</h2>
                  <p className="text-xs text-gray-400 mt-1">Distribution</p>
                </div>
                <div className="p-2.5 bg-teal-500/10 rounded-lg border border-teal-500/20">
                  <Dumbbell className="text-teal-400" size={18} />
                </div>
              </div>
              <div className="h-64 w-full relative z-10 -ml-2 text-sm">
                <PieChartComponent />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* Insights Panel */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-panel p-6 lg:p-8 lg:col-span-1 bg-gradient-to-br from-[rgba(15,23,42,0.8)] to-[rgba(30,27,75,0.8)] border-t border-l border-white/5 border-r-0 border-b-0 relative overflow-hidden group flex flex-col">
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-pink-500"></div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Info size={20} className="text-indigo-400" />
                </div>
                <h2 className="text-xl font-bold text-white">Data Insights</h2>
              </div>

              <div className="space-y-4 flex-1">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div> Core Insight</h3>
                  <p className="text-gray-200 text-sm leading-relaxed">{dashboardInsights.insight}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div> Detected Trend</h3>
                  <p className="text-gray-200 text-sm leading-relaxed">{dashboardInsights.trend}</p>
                </div>
                <div className="bg-teal-500/10 p-4 rounded-xl border border-teal-500/20 hover:bg-teal-500/20 transition-colors shadow-[0_0_15px_rgba(20,184,166,0.1)]">
                  <h3 className="text-[10px] text-teal-400 uppercase font-bold tracking-widest mb-2 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div> Recommendation</h3>
                  <p className="text-teal-50 text-sm leading-relaxed">{dashboardInsights.recommendation}</p>
                </div>
              </div>
            </motion.div>

            {/* Modular Bar Chart & Table Section */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Bar Chart */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="glass-panel p-6 lg:p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-bold text-white">Average Duration</h2>
                    <p className="text-xs text-gray-400 mt-1">Comparison by day in minutes</p>
                  </div>
                  <div className="p-2.5 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                    <TrendingUp className="text-indigo-400" size={18} />
                  </div>
                </div>
                <div className="h-64">
                  <BarChartComponent />
                </div>
              </motion.div>

              {/* Data Table */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="glass-panel p-6 lg:p-8 overflow-hidden">
                <h2 className="text-xl font-bold text-white mb-6">Recent Sessions</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 text-[11px] font-bold tracking-widest uppercase">
                        <th className="pb-4 px-4 whitespace-nowrap">Member</th>
                        <th className="pb-4 px-4 whitespace-nowrap">Session Type</th>
                        <th className="pb-4 px-4 whitespace-nowrap">Duration</th>
                        <th className="pb-4 px-4 text-right whitespace-nowrap">Calories Burnt</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentWorkouts.map((workout) => (
                        <tr key={workout.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                          <td className="py-4 px-4">
                            <div className="font-semibold text-gray-200 group-hover:text-white transition-colors">{workout.memberName}</div>
                            <div className="text-[11px] font-medium text-gray-500 mt-0.5">{workout.date}</div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase border 
                              ${workout.type === 'Cardio' ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' : ''}
                              ${workout.type === 'Strength' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : ''}
                              ${workout.type === 'HIIT' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : ''}
                              ${workout.type === 'Yoga' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : ''}
                            `}>
                              {workout.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-gray-300 font-medium text-sm">{workout.duration} <span className="text-xs text-gray-500">min</span></td>
                          <td className="py-4 px-4 text-right font-bold text-sm">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{workout.calories}</span>
                            <span className="text-xs text-gray-500 ml-1">kcal</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}

// Sub Component for KPI Cards
function KPICard({ title, value, icon, trend, delay }: { title: string, value: string, icon: React.ReactNode, trend: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 20 }}
      className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02]"
    >
      <div className="absolute -right-6 -top-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 transform group-hover:rotate-12">
        {React.cloneElement(icon as React.ReactElement<any>, { size: 120 })}
      </div>
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">{title}</h3>
        <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors">
          {icon}
        </div>
      </div>
      <div className="space-y-1.5 relative z-10">
        <h2 className="text-4xl font-bold text-white tracking-tight">{value}</h2>
        <p className="text-[11px] font-bold text-teal-400 tracking-wide uppercase flex items-center gap-1">
          <TrendingUp size={12} />
          {trend}
        </p>
      </div>
    </motion.div>
  );
}
