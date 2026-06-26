import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Instagram, Linkedin, Twitter, MessageCircle, Facebook } from 'lucide-react';
import Card from '../common/Card';

const platformIcons = {
    Instagram: <Instagram className="h-4 w-4" />,
    LinkedIn: <Linkedin className="h-4 w-4" />,
    Twitter: <Twitter className="h-4 w-4" />,
    TikTok: <MessageCircle className="h-4 w-4" />,
    Facebook: <Facebook className="h-4 w-4" />,
};

const platformColors = {
    Instagram: 'from-pink-500 to-purple-600',
    LinkedIn: 'from-blue-600 to-blue-700',
    Twitter: 'from-sky-400 to-sky-500',
    TikTok: 'from-slate-800 to-slate-900',
    Facebook: 'from-blue-500 to-blue-600',
};

export default function ViralScore({ data }) {
    if (!data) return null;

    const { viralityScore = 0, viralityCoefficient = 0, shareabilityFactors = [], platforms = [], taglines = [], contentStrategy = '', influencerType = '' } = data;

    const scoreColor = viralityScore >= 70 ? 'text-emerald-400' : viralityScore >= 45 ? 'text-yellow-400' : 'text-red-400';
    const scoreRingColor = viralityScore >= 70 ? '#34d399' : viralityScore >= 45 ? '#facc15' : '#f87171';
    const circumference = 2 * Math.PI * 52;
    const dashOffset = circumference - (viralityScore / 100) * circumference;

    return (
        <Card className="h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
                    <Zap className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-100">Viral Potential Detector</h3>
            </div>

            {/* Score + Coefficient */}
            <div className="flex items-center gap-8 mb-8">
                <div className="relative w-32 h-32 flex-shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                        <motion.circle
                            cx="60" cy="60" r="52"
                            fill="none"
                            stroke={scoreRingColor}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset: dashOffset }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span
                            className={`text-3xl font-bold ${scoreColor}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            {viralityScore}
                        </motion.span>
                        <span className="text-xs text-slate-400">/100</span>
                    </div>
                </div>
                <div>
                    <p className="text-slate-400 text-sm mb-1">Virality Coefficient</p>
                    <p className={`text-4xl font-bold ${scoreColor}`}>{viralityCoefficient}x</p>
                    <p className="text-slate-400 text-xs mt-1">{viralityCoefficient >= 1 ? 'Viral growth likely' : 'Linear growth expected'}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {shareabilityFactors.slice(0, 2).map((f, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">{f}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Platform Fit */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-3">Platform Fit</h4>
                <div className="space-y-3">
                    {platforms.map((p, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${platformColors[p.name] || 'from-slate-700 to-slate-800'} flex items-center justify-center text-white flex-shrink-0`}>
                                {platformIcons[p.name] || <Zap className="h-3 w-3" />}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm text-slate-300">{p.name}</span>
                                    <span className="text-sm font-semibold text-slate-100">{p.fitScore}%</span>
                                </div>
                                <div className="w-full bg-slate-700 rounded-full h-1.5">
                                    <motion.div
                                        className={`h-1.5 rounded-full bg-gradient-to-r ${platformColors[p.name] || 'from-sky-400 to-purple-500'}`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${p.fitScore}%` }}
                                        transition={{ duration: 0.8, delay: i * 0.1 }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Taglines */}
            <div>
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-3">AI-Generated Taglines</h4>
                <div className="space-y-2">
                    {taglines.slice(0, 3).map((t, i) => (
                        <div key={i} className="flex items-start gap-2 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <span className="text-amber-400 font-bold text-xs mt-0.5">#{i + 1}</span>
                            <p className="text-sm text-slate-300 italic">"{t}"</p>
                        </div>
                    ))}
                </div>
            </div>

            {contentStrategy && (
                <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Content Strategy</h4>
                    <p className="text-sm text-slate-300">{contentStrategy}</p>
                </div>
            )}
        </Card>
    );
}
