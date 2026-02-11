import React from 'react';
import ChartCard from '../components/ChartCard';
import { Download, Sliders } from 'lucide-react';

const Analytics = () => {
    return (
        <div className="p-6 lg:p-10 space-y-8 animate-fade-in">
            {/* Filters Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
                <h1 className="text-2xl font-display font-bold text-white">Analytics Deep Dive</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm transition-colors border border-white/5">
                        <Sliders className="w-4 h-4" /> Filters
                    </button>
                    <div className="flex bg-slate-800 rounded-lg p-1 border border-white/5">
                        <span className="px-3 py-1 bg-slate-700 rounded text-xs text-white shadow font-medium">Last 7 Days</span>
                        <span className="px-3 py-1 text-xs text-slate-400 hover:text-white cursor-pointer transition-colors">30 Days</span>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white text-sm font-bold shadow-lg shadow-primary-500/25 transition-all">
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>
            </div>

            {/* Large Trend Chart */}
            <ChartCard title="Volume vs Sentiment Trend" className="min-h-[400px]">
                <div className="relative w-full h-full flex items-end">
                    {/* Simplified Line Chart Representation */}
                    <svg className="w-full h-[300px] overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <defs>
                            <linearGradient id="grid-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.2)" />
                                <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                            </linearGradient>
                        </defs>
                        <path d="M0,80 C20,70 40,90 60,50 S80,20 100,30" fill="url(#grid-grad)" stroke="none" />
                        <path d="M0,80 C20,70 40,90 60,50 S80,20 100,30" fill="none" stroke="#3b82f6" strokeWidth="0.5" className="animate-dash" strokeDasharray="100" />

                        <path d="M0,60 C30,60 50,40 100,50" fill="none" stroke="#0ea5e9" strokeWidth="0.5" strokeDasharray="2 2" />
                    </svg>

                    {/* Hover Points Mock */}
                    <div className="absolute top-1/4 left-3/4 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white] animate-pulse"></div>
                </div>
            </ChartCard>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Topic Analysis" className="min-h-[300px]">
                    <div className="space-y-4">
                        {[
                            { topic: '#ArtificialIntelligence', sent: 88, vol: '12.4K' },
                            { topic: '#FutureTech', sent: 92, vol: '8.1K' },
                            { topic: '#DesignSystems', sent: 45, vol: '5.2K' },
                            { topic: '#DataPrivacy', sent: 12, vol: '3.9K' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800/50 transition-colors border border-transparent hover:border-white/5 cursor-pointer group">
                                <div className="flex flex-col">
                                    <span className="text-white font-medium group-hover:text-primary-400 transition-colors">{item.topic}</span>
                                    <span className="text-xs text-slate-500">{item.vol} mentions</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-sm font-bold ${item.sent > 50 ? 'text-emerald-400' : 'text-rose-400'}`}>{item.sent}% Pos</span>
                                    <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className={`h-full ${item.sent > 50 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${item.sent}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ChartCard>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white px-2">Influential Mentions</h3>
                    <div className="glass-card p-4 flex gap-4 items-start">
                        <img src="https://ui-avatars.com/api/?name=Tech+Guru&background=3b82f6&color=fff" alt="" className="w-10 h-10 rounded-full" />
                        <div>
                            <div className="flex justify-between w-full">
                                <h4 className="text-sm font-bold text-white">TechGuru_X</h4>
                                <span className="text-xs text-emerald-400 px-2 py-0.5 bg-emerald-500/10 rounded-full">POSITIVE</span>
                            </div>
                            <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                                The new Sentinel dashboard is absolutely redefining how we look at real-time market trends. The simplified UI is...
                            </p>
                        </div>
                    </div>
                    <div className="glass-card p-4 flex gap-4 items-start">
                        <img src="https://ui-avatars.com/api/?name=Market+Watch&background=f43f5e&color=fff" alt="" className="w-10 h-10 rounded-full" />
                        <div>
                            <div className="flex justify-between w-full">
                                <h4 className="text-sm font-bold text-white">MarketWatch</h4>
                                <span className="text-xs text-rose-400 px-2 py-0.5 bg-rose-500/10 rounded-full">CRITICAL</span>
                            </div>
                            <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                                Alert: Huge dip in consumer confidence observed in the tech sector. Analysts predict a rough quarter ahead.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
