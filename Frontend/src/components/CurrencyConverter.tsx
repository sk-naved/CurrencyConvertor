import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api';
import { ArrowDownCircle, AlertCircle } from 'lucide-react';

export default function CurrencyConverter() {
    const [amount, setAmount] = useState<number | ''>(100);
    const [from, setFrom] = useState('EUR');
    const [to, setTo] = useState('USD');

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['convert', amount, from, to],
        queryFn: async () => {
            if (!amount) return null;
            const res = await apiClient.get('/convert', {
                params: { from, to, amount }
            });
            return res.data;
        },
        enabled: false,
        retry: false
    });

    const handleConvert = (e: React.FormEvent) => {
        e.preventDefault();
        if (amount && from && to) {
            refetch();
        }
    };

    const getErrorMessage = (error: any) => {
        if (error?.response?.data?.error) {
            return error.response.data.error;
        }
        return error?.message || 'Failed to convert';
    };

    return (
        <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Convert Currency</h2>
                <p className="text-slate-500 text-sm mt-1">Get precise conversions instantly.</p>
            </div>

            <form onSubmit={handleConvert} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-slate-700 text-lg shadow-sm"
                        placeholder="Enter amount"
                        required
                        min="0.01"
                        step="0.01"
                    />
                </div>

                <div className="flex gap-4 items-center">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-700 mb-2">From</label>
                        <input
                            type="text"
                            value={from}
                            onChange={e => setFrom(e.target.value.toUpperCase())}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-semibold text-slate-700 shadow-sm uppercase placeholder:normal-case"
                            placeholder="e.g. EUR"
                            maxLength={3}
                            required
                        />
                    </div>

                    <div className="pt-6 text-slate-300">
                        <ArrowDownCircle className="w-8 h-8 rotate-[-90deg]" />
                    </div>

                    <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-700 mb-2">To</label>
                        <input
                            type="text"
                            value={to}
                            onChange={e => setTo(e.target.value.toUpperCase())}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-semibold text-slate-700 shadow-sm uppercase placeholder:normal-case"
                            placeholder="e.g. USD"
                            maxLength={3}
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading || !amount || !from || !to}
                    className="w-full bg-primary hover:bg-blue-600 text-white font-medium py-3.5 px-4 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/30 flex justify-center items-center gap-2"
                >
                    {isLoading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : 'Convert'}
                </button>
            </form>

            {error && (
                <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex gap-3 animate-fade-in shadow-sm">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">{getErrorMessage(error)}</p>
                </div>
            )}

            {data && !error && (
                <div className="mt-8 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 text-center animate-slide-up shadow-sm">
                    <p className="text-slate-500 text-sm mb-2">{amount} {data.from} =</p>
                    <p className="text-4xl font-extrabold text-green-700 mb-2">
                        {data.convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} <span className="text-xl">{data.to}</span>
                    </p>
                    <p className="text-xs font-semibold text-green-600/70 border-t border-green-200/50 pt-3 mt-3 inline-block">
                        1 {data.from} = {data.rate} {data.to}
                    </p>
                </div>
            )}
        </div>
    );
}
