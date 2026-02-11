import React from 'react';
import { Share2, ZoomIn, ZoomOut, Maximize } from 'lucide-react';

const Network = () => {
    return (
        <div className="h-[calc(100vh-80px)] lg:h-screen w-full relative overflow-hidden bg-slate-950">

            {/* Floating Controls */}
            <div className="absolute top-24 left-6 z-20 flex flex-col gap-2 glass p-2 rounded-xl">
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"><ZoomIn className="w-5 h-5" /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"><ZoomOut className="w-5 h-5" /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"><Maximize className="w-5 h-5" /></button>
            </div>

            {/* Legend */}
            <div className="absolute bottom-6 left-6 z-20 glass p-4 rounded-xl min-w-[200px]">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Map Legend</h4>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span> Positive Core
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"></span> Negative Nexus
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-slate-500 opacity-50"></span> Neutral Node
                    </div>
                </div>
            </div>

            {/* Sidebar Info Panel */}
            <div className="absolute top-24 right-6 bottom-6 w-80 glass-card p-0 flex flex-col z-20 overflow-hidden">
                <div className="p-4 border-b border-white/5">
                    <h3 className="font-bold text-white flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-primary-500" /> Top Influencers
                    </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div key={item} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold border border-white/10">#{item}</div>
                                <div>
                                    <p className="text-sm font-medium text-white group-hover:text-primary-400">@User_{item}99</p>
                                    <p className="text-[10px] text-slate-500">Reach: 2.1M</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-bold text-emerald-400">98.2</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive Canvas Area (Mocked visually) */}
            <div className="absolute inset-0 flex items-center justify-center">
                {/* Central Node */}
                <div className="relative w-4 w-4 bg-primary-500 rounded-full animate-pulse shadow-[0_0_30px_#3b82f6]">
                    <div className="absolute -inset-8 border border-primary-500/20 rounded-full animate-ping opacity-20"></div>
                    <div className="absolute -inset-16 border border-primary-500/10 rounded-full"></div>
                </div>

                {/* Connected Nodes Mockups */}
                <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_15px_#10b981] animate-float"></div>
                <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_15px_#f43f5e] animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-slate-400 rounded-full opacity-50"></div>
                <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-slate-400 rounded-full opacity-50"></div>

                {/* SVG Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                    <line x1="50%" y1="50%" x2="25%" y2="33%" stroke="white" strokeWidth="1" />
                    <line x1="50%" y1="50%" x2="66%" y2="66%" stroke="white" strokeWidth="1" />
                    <line x1="25%" y1="33%" x2="66%" y2="66%" stroke="white" strokeWidth="0.5" strokeDasharray="5 5" />
                </svg>
            </div>

            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>

        </div>
    );
};

export default Network;
