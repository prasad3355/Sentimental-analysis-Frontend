import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="h-20 glass z-40 flex items-center justify-between px-6 lg:px-10 transition-all duration-300">
            {/* Left: Mobile Menu Trigger (Visible on small screens) & Page Title Placeholder */}
            <div className="flex items-center gap-4">
                <button className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors">
                    <Menu className="w-6 h-6" />
                </button>

                {/* Breadcrumbs or Title could go here dynamically */}
                <div className="hidden md:block">
                    <h2 className="text-lg font-semibold text-white tracking-wide">
                        Dashboard Overview
                    </h2>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-6">
                {/* Search Bar */}
                <div className="hidden md:flex items-center relative group">
                    <Search className="absolute left-3 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search keywords or @users..."
                        className="bg-slate-900/50 border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 w-64 transition-all"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 text-slate-400 hover:text-white transition-colors group">
                    <Bell className="w-5 h-5 group-hover:animate-swing" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-accent-blue rounded-full shadow-[0_0_8px_#0ea5e9] animate-pulse"></span>
                </button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-white/5">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-white">Admin User</p>
                        <p className="text-xs text-slate-400">Head of Analytics</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 border border-white/10 flex items-center justify-center overflow-hidden ring-2 ring-transparent hover:ring-primary-500/50 transition-all cursor-pointer">
                        <span className="text-sm font-bold text-white">AU</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
