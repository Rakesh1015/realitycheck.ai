import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, TrendingUp, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

export default function Hero() {
    return (
        <div className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute inset-0 bg-transparent">
                <div className="glow-orb glow-orb-primary w-[800px] h-[800px] top-0 right-0 animate-blob"></div>
                <div className="glow-orb glow-orb-secondary w-[600px] h-[600px] bottom-0 left-0 animate-blob animation-delay-2000"></div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--color-text-muted) 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-sm mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-sm font-medium text-slate-300">Claude 3.5 Sonnet Integration Live</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight mb-6">
                        Test Your Ideas Against <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400 drop-shadow-sm">
                            Real-World Data.
                        </span>
                    </h1>

                    <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        AI-powered business validation in under 60 seconds. Stop guessing. Start building with data-driven confidence using OpenStreetMap and Claude AI.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link to="/signup">
                            <Button size="lg" className="h-14 px-8 text-lg font-semibold gradient-button group text-white border-0">
                                Try Free Analysis
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-slate-700 text-slate-300 hover:bg-slate-800/50 backdrop-blur-sm transition-colors">
                                View Live Demo
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
                >
                    {/* Stats Cards */}
                    <div className="glass-card hover:bg-white/5 transition-colors p-6 flex flex-col items-center justify-center rounded-2xl">
                        <CheckCircle2 className="h-8 w-8 text-emerald-400 mb-2" />
                        <span className="text-2xl font-bold">5K+</span>
                        <span className="text-sm text-slate-400">Ideas Validated</span>
                    </div>
                    <div className="glass-card hover:bg-white/5 transition-colors p-6 flex flex-col items-center justify-center rounded-2xl">
                        <MapPin className="h-8 w-8 text-sky-400 mb-2" />
                        <span className="text-2xl font-bold">1M+</span>
                        <span className="text-sm text-slate-400">Locations Map</span>
                    </div>
                    <div className="glass-card hover:bg-white/5 transition-colors p-6 flex flex-col items-center justify-center rounded-2xl">
                        <TrendingUp className="h-8 w-8 text-purple-400 mb-2" />
                        <span className="text-2xl font-bold">$2B+</span>
                        <span className="text-sm text-slate-400">Capital Saved</span>
                    </div>
                    <div className="glass-card hover:bg-white/5 transition-colors p-6 flex flex-col items-center justify-center rounded-2xl">
                        <BarChart3 className="h-8 w-8 text-pink-400 mb-2" />
                        <span className="text-2xl font-bold">98%</span>
                        <span className="text-sm text-slate-400">Accuracy Rate</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
