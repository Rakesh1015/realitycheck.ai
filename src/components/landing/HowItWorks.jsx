import React from 'react';
import { motion } from 'framer-motion';

export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Input or Upload",
            description: "Type your business idea or simply drag-and-drop your pitch deck/business plan (PDF, PPTX, DOCX). Our AI extracts the core concept instantly."
        },
        {
            number: "02",
            title: "Set Your Coordinates",
            description: "Define your target city or neighborhood. We'll pull live localized data to map competitors and footfall indicators automatically."
        },
        {
            number: "03",
            title: "Get The Reality Score",
            description: "Wait 60 seconds. Receive a comprehensive, brutally honest report detailing strengths, critical risks, and actionable pivot strategies."
        }
    ];

    return (
        <section className="py-24 bg-[var(--color-background-base)] text-[var(--color-text-main)] relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-sky-900/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <h2 className="text-sky-400 font-semibold tracking-wide uppercase text-sm mb-3">Workflow</h2>
                    <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-slate-100">
                        Validate in three simple steps
                    </h3>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-gray-700"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative flex flex-col items-center text-center group"
                            >
                                <div className="w-24 h-24 rounded-full bg-slate-900/50 backdrop-blur-sm border border-slate-700 flex items-center justify-center shadow-xl group-hover:border-sky-500/50 transition-colors relative z-10 mb-8">
                                    <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-sky-400 to-purple-400">
                                        {step.number}
                                    </span>
                                </div>
                                <h4 className="text-xl font-heading font-bold mb-4 text-slate-100">{step.title}</h4>
                                <p className="text-slate-400 leading-relaxed px-4">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
