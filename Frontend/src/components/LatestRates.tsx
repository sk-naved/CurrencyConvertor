import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api';
import { Search } from 'lucide-react';

export default function LatestRates() {
    const [base, setBase] = useState('EUR');
    const [search, setSearch] = useState('');

    const { data, isLoading, error } = useQuery({
        queryKey: ['latest', base],
        queryFn: async () => {
            const res = await apiClient.get('/Rates/latest', { params: { baseCurrency: base } });
            return res.data;
        },
        retry: false
    });

    const ratesData = data?.rates ? Object.entries(data.rates as Record<string, number>) : [];
    const filteredRates = ratesData.filter(([currency]) => currency.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Latest Rates</h2>
                    <p className="text-slate-500 text-sm mt-1">Live exchange rates updated dynamically.</p>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">Base:</span>
                        <input
                            type="text"
                            value={base}
                            onChange={e => setBase(e.target.value.toUpperCase())}
                            className="pl-14 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none uppercase font-bold text-slate-700 w-32 shadow-sm transition-all text-center"
                            maxLength={3}
                        />
                    </div>

                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none text-slate-700 shadow-sm transition-all"
                        />
                    </div>
                </div>
            </div>

            {isLoading && (
                <div className="text-center py-16 text-slate-400 flex flex-col items-center">
                    <span className="inline-block w-8 h-8 border-4 border-slate-200 border-t-secondary rounded-full animate-spin mb-4"></span>
                    Loading latest rates...
                </div>
            )}

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium shadow-sm">
                    Failed to load rates. Make sure the base currency is valid and the server is running.
                </div>
            )}

            {data && !isLoading && (
                <div className="bg-white/80 rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in backdrop-blur-md">
                    <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50/90 sticky top-0 z-10 shadow-sm border-b border-slate-200 backdrop-blur-md">
                                <tr>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">Currency</th>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider text-right">Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100/60">
                                {filteredRates.length ? filteredRates.map(([currency, rate]) => (
                                    <tr key={currency} className="hover:bg-indigo-50/30 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-700 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100/50 text-indigo-700 flex items-center justify-center font-bold text-xs shadow-inner">
                                                {currency}
                                            </div>
                                            <span className="tracking-wide">{currency}</span>
                                        </td>
                                        <td className="py-4 px-6 font-mono text-slate-700 text-right font-medium text-lg tracking-tight">
                                            {Number(rate).toLocaleString(undefined, { minimumFractionDigits: 4 })}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={2} className="py-12 text-center text-slate-500 italic">No currencies found matching "{search}"</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="p-3 bg-slate-50/80 border-t border-slate-100 text-xs text-slate-400 text-center font-medium bg-gradient-to-t flex justify-center items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        Last updated: {data.date || new Date().toISOString().split('T')[0]}
                    </div>
                </div>
            )}
        </div>
    );
}
