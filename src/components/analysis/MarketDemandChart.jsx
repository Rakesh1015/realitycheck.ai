import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../common/Card';

export default function MarketDemandChart({ data }) {
    // Handle the forecast array from the marketAnalysis object
    const chartData = data?.forecast || [
        { year: 'Year 1', growth: 15 },
        { year: 'Year 2', growth: 32 },
        { year: 'Year 3', growth: 48 },
    ];

    return (
        <Card className="h-[400px]">
            <h3 className="text-xl font-heading font-bold text-slate-100 mb-2">Market Search Trajectory</h3>
            <p className="text-slate-400 text-sm mb-6">Estimated search volume over the last 6 months</p>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={chartData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorSearches" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} unit="%" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '8px' }}
                            itemStyle={{ color: '#F8FAFC' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="growth"
                            stroke="#38BDF8"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorSearches)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
