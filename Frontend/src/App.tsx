import { useState } from 'react';
import CurrencyConverter from './components/CurrencyConverter';
import LatestRates from './components/LatestRates';
import HistoricalRates from './components/HistoricalRates';
import { ArrowLeftRight, Clock, Activity } from 'lucide-react';

function App() {
    const [activeTab, setActiveTab] = useState<'convert' | 'latest' | 'historical'>('convert');

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-tr from-background via-slate-50 to-indigo-50/30">
            <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 mix-blend-multiply pointer-events-none"></div>
            <div className="absolute top-40 left-0 -m-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <main className="relative max-w-5xl mx-auto px-4 py-8 sm:py-16 sm:px-6 lg:px-8 z-10 animate-fade-in">
                <header className="text-center mb-10">
                    <div className="inline-block p-4 rounded-full bg-white/50 shadow-sm mb-4">
                        <ArrowLeftRight className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4 drop-shadow-sm">
                        Global Exchange
                    </h1>
                    <p className="text-lg text-slate-500/80 max-w-2xl mx-auto font-medium">
                        Real-time exchange rates, secure conversions, and historical data powered by the public Frankfurter API.
                    </p>
                </header>

                <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl shadow-indigo-100/50 border border-white overflow-hidden">
                    <nav className="flex border-b border-slate-100 bg-white/40">
                        <button
                            onClick={() => setActiveTab('convert')}
                            className={`flex-1 py-5 px-4 text-center font-medium transition-all duration-300 flex items-center justify-center gap-2 ${activeTab === 'convert' ? 'text-primary bg-primary/5 border-b-2 border-primary shadow-[inset_0_-2px_0_rgba(59,130,246,0.1)]' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'}`}
                        >
                            <ArrowLeftRight size={18} /> Convert
                        </button>
                        <button
                            onClick={() => setActiveTab('latest')}
                            className={`flex-1 py-5 px-4 text-center font-medium transition-all duration-300 flex items-center justify-center gap-2 ${activeTab === 'latest' ? 'text-primary bg-primary/5 border-b-2 border-primary shadow-[inset_0_-2px_0_rgba(59,130,246,0.1)]' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'}`}
                        >
                            <Activity size={18} /> Latest Rates
                        </button>
                        <button
                            onClick={() => setActiveTab('historical')}
                            className={`flex-1 py-5 px-4 text-center font-medium transition-all duration-300 flex items-center justify-center gap-2 ${activeTab === 'historical' ? 'text-primary bg-primary/5 border-b-2 border-primary shadow-[inset_0_-2px_0_rgba(59,130,246,0.1)]' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'}`}
                        >
                            <Clock size={18} /> Historical
                        </button>
                    </nav>

                    <div className="p-6 sm:p-8 md:p-12 animate-slide-up bg-white/30 min-h-[400px]">
                        {activeTab === 'convert' && <CurrencyConverter />}
                        {activeTab === 'latest' && <LatestRates />}
                        {activeTab === 'historical' && <HistoricalRates />}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default App
