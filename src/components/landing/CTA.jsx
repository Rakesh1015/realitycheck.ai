import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
    return (
        <section className="py-24 bg-[var(--color-background-base)] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-gradient-to-r from-sky-500/10 to-purple-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-card rounded-3xl p-12 md:p-16 border border-slate-700 shadow-2xl overflow-hidden relative"
                >
                    {/* Inner decorative gradients */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/20 rounded-full blur-[80px]"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]"></div>

                    <div className="relative z-10">
                        <div className="inline-flex items-center justify-center p-3 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-2xl mb-8 shadow-inner">
                            <Sparkles className="h-8 w-8" />
                        </div>

                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-100 mb-6 drop-shadow-sm">
                            Ready for your Reality Check?
                        </h2>

                        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Join thousands of founders who stopped guessing and started building with confidence. Get your first analysis free.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link to="/signup">
                                <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg shadow-sky-500/20 group w-full sm:w-auto gradient-button text-white border-0">
                                    Start Free Validation
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <p className="text-sm text-slate-500 sm:ml-4 font-medium">
                                No credit card required
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
