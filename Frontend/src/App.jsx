import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Network from './pages/Network';
import LiveFeed from './pages/LiveFeed';

// Layout wrapper to conditionally show UI based on route if needed, 
// for now keeping it simple as all pages share the layout
const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-primary-500/30">
      <Sidebar />
      <div className="flex-1 lg:ml-64 transition-all duration-300 flex flex-col min-h-screen relative">
        <Topbar />
        <main className="flex-1 relative z-10 overflow-x-hidden">
          {children}
        </main>

        {/* Background Ambient Glows */}
        <div className="fixed top-20 right-0 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen" />
        <div className="fixed bottom-0 left-64 w-[500px] h-[500px] bg-accent-violet/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen" />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <div className="flex flex-col">
          <section id="dashboard" className="min-h-screen">
            <Dashboard />
          </section>
          <section id="analytics" className="min-h-screen">
            <Analytics />
          </section>
          <section id="network" className="min-h-screen">
            <Network />
          </section>
          <section id="live" className="min-h-screen">
            <LiveFeed />
          </section>
        </div>
      </Layout>
    </Router>
  );
}

export default App;
