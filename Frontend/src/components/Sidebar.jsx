import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BarChart2, Network, Radio, Rocket } from 'lucide-react';

const Sidebar = () => {
    const [activeSection, setActiveSection] = useState('dashboard');

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '#dashboard', id: 'dashboard' },
        { icon: BarChart2, label: 'Analytics', path: '#analytics', id: 'analytics' },
        { icon: Network, label: 'Network', path: '#network', id: 'network' },
        { icon: Radio, label: 'Live Feed', path: '#live', id: 'live' },
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px', // Trigger when section is near top
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
        }
    };

    return (
        <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 glass z-50 flex flex-col border-r border-white/5 transition-all duration-300">
            {/* Logo */}
            <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-white/5">
                <div className="relative flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-violet flex items-center justify-center animate-glow">
                        <Rocket className="text-white w-6 h-6" />
                    </div>
                    <span className="hidden lg:block font-display font-bold text-xl tracking-tight text-white">
                        Sentix<span className="text-primary-500">AI</span>
                    </span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-8 px-2 lg:px-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <a
                            key={item.path}
                            href={item.path}
                            onClick={(e) => handleNavClick(e, item.id)}
                            className={`
              relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group cursor-pointer
              ${isActive
                                    ? 'bg-primary-600/20 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }
            `}
                        >
                            <item.icon className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                            <span className="hidden lg:block font-medium">{item.label}</span>

                            {/* Active Indicator Line */}
                            {isActive && (
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-500 rounded-l-full shadow-[0_0_10px_#3b82f6]" />
                            )}
                        </a>
                    );
                })}
            </nav>

            {/* User / Upgrade Card - REMOVED */}

        </aside>
    );
};

export default Sidebar;
