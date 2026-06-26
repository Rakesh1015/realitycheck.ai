import React from 'react';
import Card from '../common/Card';
import { ArrowUpRight, ArrowDownRight, Zap, ShieldAlert } from 'lucide-react';

export default function SwotAnalysis({ swot: propSwot }) {
    // Fallback data
    const swot = propSwot || {
        strengths: ['Unique value proposition', 'Low initial overhead'],
        weaknesses: ['High dependency on local footfall', 'Unproven target demographic'],
        opportunities: ['Growing trend in eco-friendly products', 'Partnerships with local startups'],
        threats: ['Established local competitors', 'Potential regulatory changes in city zoning']
    };

    return (
        <Card>
            <h3 className="text-xl font-heading font-bold text-slate-100 mb-6">SWOT Analysis</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/20">
                    <div className="flex items-center gap-2 mb-3">
                        <ArrowUpRight className="h-5 w-5 text-emerald-400" />
                        <h4 className="font-bold text-emerald-100">Strengths</h4>
                    </div>
                    <ul className="space-y-2">
                        {swot.strengths.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                                <span className="text-emerald-500 mt-0.5">•</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-3">
                        <ArrowDownRight className="h-5 w-5 text-amber-500" />
                        <h4 className="font-bold text-amber-100">Weaknesses</h4>
                    </div>
                    <ul className="space-y-2">
                        {swot.weaknesses.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Opportunities */}
                <div className="p-4 rounded-xl bg-sky-500/15 border border-sky-500/20">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="h-5 w-5 text-sky-400" />
                        <h4 className="font-bold text-sky-100">Opportunities</h4>
                    </div>
                    <ul className="space-y-2">
                        {swot.opportunities.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                                <span className="text-sky-500 mt-0.5">•</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Threats */}
                <div className="p-4 rounded-xl bg-red-500/15 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-3">
                        <ShieldAlert className="h-5 w-5 text-red-400" />
                        <h4 className="font-bold text-red-100">Critical Threats</h4>
                    </div>
                    <ul className="space-y-2">
                        {swot.threats.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                                <span className="text-red-500 mt-0.5">•</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Card>
    );
}
