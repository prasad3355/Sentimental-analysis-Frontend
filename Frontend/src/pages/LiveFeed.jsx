import React from 'react';
import TweetCard from '../components/TweetCard';
import { Filter } from 'lucide-react';

const LiveFeed = () => {
    const mockTweets = [
        {
            id: 1,
            avatar: 'https://ui-avatars.com/api/?name=Tesla+Fan&background=000&color=fff',
            username: 'TeslaInsider',
            handle: 'tesla_bull',
            content: 'The new autonomous driving update is mind-blowing. It handled the downtown construction zone perfectly! 🚗💨 #Tesla #AI',
            sentiment: 'positive',
            time: '2m ago',
            stats: { replies: 12, retweets: 45, likes: 210 }
        },
        {
            id: 2,
            avatar: 'https://ui-avatars.com/api/?name=Crypto+King&background=facc15&color=000',
            username: 'CryptoKing',
            handle: 'btc_maxi',
            content: 'Market is looking very shaky right now. Support levels broken. I am waiting on the sidelines. 📉',
            sentiment: 'negative',
            time: '15m ago',
            stats: { replies: 89, retweets: 120, likes: 540 }
        },
        {
            id: 3,
            avatar: 'https://ui-avatars.com/api/?name=News+Bot&background=ef4444&color=fff',
            username: 'TechNewsGlobal',
            handle: 'tech_news',
            content: 'JUST IN: Global chip shortage expected to ease by Q4 2024 according to new industry report.',
            sentiment: 'neutral',
            time: '32m ago',
            stats: { replies: 5, retweets: 24, likes: 80 }
        },
        {
            id: 4,
            avatar: 'https://ui-avatars.com/api/?name=Sarah+J&background=ec4899&color=fff',
            username: 'SarahJenkins',
            handle: 'sarah_j',
            content: 'Absolutely loving the new UI on this platform. So clean and responsive! ✨',
            sentiment: 'positive',
            time: '1h ago',
            stats: { replies: 2, retweets: 5, likes: 20 }
        }
    ];

    return (
        <div className="p-6 lg:p-10 container mx-auto max-w-5xl animate-fade-in">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse"></span>
                        Live Sentiment Feed
                    </h1>
                    <p className="text-slate-400 mt-1">Real-time analysis stream directly from Firehose.</p>
                </div>

                <div className="glass p-1 rounded-lg flex gap-1">
                    {['All', 'Positive', 'Negative', 'Alerts'].map((tab, i) => (
                        <button
                            key={tab}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${i === 0 ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Feed Column */}
                <div className="lg:col-span-2 space-y-4">
                    {mockTweets.map(tweet => (
                        <TweetCard key={tweet.id} {...tweet} />
                    ))}
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Feed Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400 text-sm">Velocity</span>
                                <span className="text-white font-mono">24 tweets/sec</span>
                            </div>
                            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-accent-cyan w-3/4"></div>
                            </div>

                            <div className="flex justify-between items-center mt-4">
                                <span className="text-slate-400 text-sm">Processing Latency</span>
                                <span className="text-emerald-400 font-mono">45ms</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 border-l-4 border-l-rose-500">
                        <h3 className="text-sm font-bold text-rose-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Filter className="w-4 h-4" /> Active Filters
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 rounded bg-rose-500/10 text-rose-400 text-xs border border-rose-500/20">Topic: Tech</span>
                            <span className="px-2 py-1 rounded bg-rose-500/10 text-rose-400 text-xs border border-rose-500/20">Lang: EN</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveFeed;
