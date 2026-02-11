import React from 'react';
import { Twitter, TrendingUp, Users, Activity, MoreVertical } from 'lucide-react';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';

const Dashboard = () => {
    return (
        <div className="p-6 lg:p-10 space-y-8 animate-fade-in">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-white mb-2">Sentiment Overview</h1>
                    <p className="text-slate-400">Real-time analysis of your social footprint.</p>
                </div>
                <div className="flex gap-3">
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 animate-pulse-slow">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        SYSTEM ACTIVE
                    </span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Tweets"
                    value="1,248,302"
                    change="+12.4%"
                    isPositive={true}
                    icon={Twitter}
                    delay={100}
                />
                <StatCard
                    title="Avg Sentiment"
                    value="74/100"
                    change="+5.2%"
                    isPositive={true}
                    icon={Activity}
                    delay={200}
                />
                <StatCard
                    title="Social Reach"
                    value="45.8M"
                    change="+8.2%"
                    isPositive={true}
                    icon={Users}
                    delay={300}
                />
                <StatCard
                    title="Engagement Rate"
                    value="4.8%"
                    change="-2.1%"
                    isPositive={false}
                    icon={TrendingUp}
                    delay={400}
                />
            </div>

            {/* Main Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sentiment Distribution */}
                <ChartCard title="Sentiment Distribution" className="lg:col-span-1 min-h-[350px]">
                    <div className="absolute inset-0 flex items-center justify-center p-6">
                        {/* CSS-only Donut Chart Placeholder */}
                        <div className="relative w-48 h-48 rounded-full border-[16px] border-slate-800 flex items-center justify-center">
                            {/* Segments simulated with conic gradients would be complex, using simple borders for mock */}
                            <div className="absolute inset-0 rounded-full border-[16px] border-transparent border-t-emerald-500 border-r-emerald-500 rotate-45 opacity-80" />
                            <div className="absolute inset-0 rounded-full border-[16px] border-transparent border-t-primary-500 rotate-[200deg] opacity-80" />
                            <div className="absolute inset-0 rounded-full border-[16px] border-transparent border-t-rose-500 rotate-[300deg] opacity-80" />

                            <div className="text-center">
                                <span className="block text-3xl font-bold text-white">74%</span>
                                <span className="text-xs text-slate-400">Positive</span>
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-6">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span className="w-3 h-3 rounded-full bg-emerald-500" /> Positive
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span className="w-3 h-3 rounded-full bg-primary-500" /> Neutral
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span className="w-3 h-3 rounded-full bg-rose-500" /> Negative
                        </div>
                    </div>
                </ChartCard>

                {/* Emotional Intensity */}
                <ChartCard title="Emotional Intensity" className="lg:col-span-1 min-h-[350px]">
                    <div className="flex flex-col justify-center h-full gap-6 px-2">
                        {['Joy', 'Surprise', 'Anger', 'Fear'].map((emotion, i) => (
                            <div key={emotion} className="group">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-300 group-hover:text-white transition-colors">{emotion}</span>
                                    <span className="text-slate-500">{[78, 45, 12, 5][i]}%</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${i === 0 ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' :
                                                i === 1 ? 'bg-primary-500 shadow-[0_0_10px_#3b82f6]' :
                                                    i === 2 ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : 'bg-slate-600'
                                            }`}
                                        style={{ width: `${[78, 45, 12, 5][i]}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </ChartCard>

                {/* Placeholder for Timeline */}
                <ChartCard title="Sentiment Timeline" className="lg:col-span-1 min-h-[350px]">
                    <div className="flex items-end justify-between h-52 px-2 mt-8 gap-2">
                        {[40, 60, 45, 70, 85, 65, 90, 80, 50, 60, 75, 95].map((h, i) => (
                            <div
                                key={i}
                                className="w-full bg-primary-500/20 rounded-t-sm hover:bg-primary-500/50 transition-colors relative group"
                                style={{ height: `${h}%` }}
                            >
                                <div className="absolute bottom-0 w-full bg-primary-500 blur-md opacity-20 h-full" />
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}%
                                </div>
                            </div>
                        ))}
                    </div>
                </ChartCard>
            </div>
        </div>
    );
};

export default Dashboard;
