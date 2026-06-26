import React from 'react';
import Card from '../common/Card';
import { Target, Map, TrendingUp, Share2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
    const features = [
        {
            title: "Idea Reality Analyzer",
            description: "A brutally honest 360° assessment of your concept. We leverage Claude 3.5 Sonnet to stress-test your logic, detect regulatory risks, and output a definitive Reality Score.",
            icon: <Target className="h-7 w-7 text-white" />,
            color: "from-sky-500 to-indigo-600",
            badge: "AI Powered"
        },
        {
            title: "Location Intel Map",
            description: "Stop guessing geographic viability. We cross-reference OpenStreetMap data to map competitor density, footfall drivers, and nearby amenities within a 5km launch radius.",
            icon: <Map className="h-7 w-7 text-white" />,
            color: "from-indigo-600 to-purple-600",
            badge: "OSM Integration"
        },
        {
            title: "Market Demand Engine",
            description: "Identify whether you're entering a blue ocean or a saturated shark-tank. Our engine projects market growth trajectories and offers automated pivot suggestions.",
            icon: <TrendingUp className="h-7 w-7 text-white" />,
            color: "from-purple-600 to-pink-600",
            badge: "Predictive"
        },
        {
            title: "Viral Potential Radar",
            description: "Predict shareability before you spend a cent on marketing. We calculate virality coefficients, suggest platform fits, and generate AI-powered taglines that stick.",
            icon: <Share2 className="h-7 w-7 text-white" />,
            color: "from-amber-500 to-orange-600",
            badge: "Social Strategy"
        }
    ];

    return (
        <section className="py-32 bg-transparent relative overflow-hidden" id="features">
            {/* Background elements for depth and visibility */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-6"
                    >
                        <Zap className="h-3 w-3" /> The Core Engine
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-slate-100 mb-8 leading-tight">
                        Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-400">Brutal Accuracy.</span>
                    </h2>
                    <p className="text-slate-400 text-xl leading-relaxed">
                        RealityCheck AI doesn't just evaluate text. It stress-tests concepts against multi-dimensional data: live competitor locations, search trends, and platform virality.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full border border-slate-800/80 bg-slate-900/60 hover:bg-slate-900/80 hover:border-sky-500/40 p-8 flex flex-col group transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.15)]">
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${feature.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500`}>
                                        {feature.icon}
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-800/80 text-slate-400 border border-slate-700/50">
                                        {feature.badge}
                                    </span>
                                </div>
                                <h4 className="text-2xl font-heading font-bold text-slate-100 mb-4 group-hover:text-sky-400 transition-colors">
                                    {feature.title}
                                </h4>
                                <p className="text-slate-400 leading-relaxed text-sm md:text-base flex-1">
                                    {feature.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
