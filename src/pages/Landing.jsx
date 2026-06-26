import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import CTA from '../components/landing/CTA';

export default function Landing() {
    return (
        <div className="min-h-screen bg-[#020617] font-body text-slate-100 selection:bg-sky-500/20 selection:text-sky-300">
            <Navbar />

            <main>
                <Hero />
                <Features />
                <HowItWorks />
                <CTA />
            </main>

            <Footer />
        </div>
    );
}
