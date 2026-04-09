import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api';
import { ChevronLeft, ChevronRight, Calendar, AlertCircle } from 'lucide-react';
import { format, subDays } from 'date-fns';

export default function HistoricalRates() {
    const [base, setBase] = useState('EUR');
    const [startDate, setStartDate] = useState(format(subDays(new Date(), 30), 'yyyy-MM-dd'));
    const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const { data, isLoading, error } = useQuery({
        queryKey: ['historical', base, startDate, endDate, page],
        queryFn: async () => {
            const res = await apiClient.get('/Rates/historical', {
                params: { baseCurrency: base, startDate, endDate, page, pageSize }
            });
            return res.data;
        },
        retry: false
    });

    // Whenever dates or base change, go to page 1
    const handleDateChange = (type: 'start' | 'end', val: string) => {
        if (type === 'start') setStartDate(val);
        else setEndDate(val);
        setPage(1);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 border-b border-slate-200/60 pb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Historical Rates</h2>
                    <p className="text-slate-500 text-sm mt-1">Analyze trends over custom date ranges.</p>
                </div>

                <div className="flex flex-wrap gap-4 items-center bg-white/60 p-3 rounded-2xl shadow-sm border border-slate-100">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs uppercase tracking-wider">Base</span>
                        <input
                            type="text"
                            value={base}
                            onChange={e => { setBase(e.target.value.toUpperCase()); setPage(1); }}
                            className="pl-14 pr-3 py-2 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none uppercase font-bold text-slate-700 w-28 bg-white"
                            maxLength={3}
                        />
                    </div>

                    <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

                    <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-slate-400" />
                        <input
                            type="date"
                            value={startDate}
                            onChange={e => handleDateChange('start', e.target.value)}
                            className="px-3 py-2 rounded-xl border border-slate-200 focus:border-primary outline-none text-slate-600 bg-white"
                        />
                        <span className="text-slate-400 mx-1">to</span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={e => handleDateChange('end', e.target.value)}
                            className="px-3 py-2 rounded-xl border border-slate-200 focus:border-primary outline-none text-slate-600 bg-white"
                        />
                    </div>
                </div>
            </div>

            {isLoading && (
                <div className="text-center py-20 text-slate-400 flex flex-col items-center">
                    <span className="inline-block w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></span>
                    Fetching historical data...
                </div>
            )}

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex gap-3 animate-fade-in shadow-sm">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">Failed to load historical rates. Verify your dates and base currency.</p>
                </div>
            )}

            {data && !isLoading && (
                <div className="bg-white/80 rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-slide-up backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/80 border-b border-slate-200">
                                <tr>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">Date</th>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">USD</th>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">GBP</th>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">JPY</th>
                                    <th className="py-4 px-6 font-semibold text-slate-500 text-xs uppercase tracking-wider">CAD</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100/60">
                                {data.data && data.data.length > 0 ? data.data.map((record: any) => (
                                    <tr key={record.date} className="hover:bg-indigo-50/40 transition-colors">
                                        <td className="py-4 px-6 font-medium text-slate-800">{record.date}</td>
                                        <td className="py-4 px-6 font-mono text-slate-600">{record.rates?.USD?.toFixed(4) || '-'}</td>
                                        <td className="py-4 px-6 font-mono text-slate-600">{record.rates?.GBP?.toFixed(4) || '-'}</td>
                                        <td className="py-4 px-6 font-mono text-slate-600">{record.rates?.JPY?.toFixed(4) || '-'}</td>
                                        <td className="py-4 px-6 font-mono text-slate-600">{record.rates?.CAD?.toFixed(4) || '-'}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="py-12 text-center text-slate-500 italic">No rate history found for this range.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Controls */}
                    {data.totalPages > 1 && (
                        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-sm text-slate-500 font-medium tracking-wide">
                                Showing page <span className="font-bold text-slate-700">{data.page}</span> of <span className="font-bold text-slate-700">{data.totalPages}</span>
                                <span className="ml-2 text-slate-400">({data.totalRecords} total records)</span>
                            </span>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={data.page === 1}
                                    className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                                    disabled={data.page === data.totalPages}
                                    className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
