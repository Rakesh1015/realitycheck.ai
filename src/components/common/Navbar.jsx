import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Target, Menu, X } from 'lucide-react';
import Button from './Button';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const { currentUser, logout } = useAuth();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const transparentNav = location.pathname === '/' && !isScrolled;

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${transparentNav ? 'bg-transparent py-6' : 'bg-slate-900/80 backdrop-blur-md border-b border-white/5 shadow-sm py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className={`p-2 rounded-lg transition-colors ${transparentNav ? 'bg-white/10 backdrop-blur-sm' : 'bg-sky-500/10 group-hover:bg-sky-500/20'}`}>
                            <Target className={`h-6 w-6 ${transparentNav ? 'text-white' : 'text-sky-400'}`} />
                        </div>
                        <span className={`font-heading font-bold text-xl ${transparentNav ? 'text-white' : 'text-slate-100'}`}>
                            RealityCheck<span className={`${transparentNav ? 'text-sky-300' : 'text-sky-400'}`}>.ai</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={`text-sm font-medium transition-colors ${transparentNav ? 'text-white/80 hover:text-white' : 'text-slate-400 hover:text-slate-100'}`}>How It Works</Link>
                        <Link to="/" className={`text-sm font-medium transition-colors ${transparentNav ? 'text-white/80 hover:text-white' : 'text-slate-400 hover:text-slate-100'}`}>Features</Link>

                        <div className="flex items-center space-x-4">
                            {currentUser ? (
                                <>
                                    <Link to="/dashboard" className={`text-sm font-medium transition-colors ${transparentNav ? 'text-white/80 hover:text-white' : 'text-slate-400 hover:text-slate-100'}`}>Dashboard</Link>
                                    <Button variant={transparentNav ? 'secondary' : 'primary'} onClick={logout} size="sm" className={!transparentNav ? 'gradient-button text-white border-0' : 'bg-white/10 text-white hover:bg-white/20 border-0'}>
                                        Log Out
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className={`text-sm font-medium transition-colors ${transparentNav ? 'text-white/80 hover:text-white' : 'text-slate-400 hover:text-slate-100'}`}>Sign In</Link>
                                    <Link to="/signup">
                                        <Button variant={transparentNav ? 'secondary' : 'primary'} size="sm" className={!transparentNav ? 'gradient-button text-white border-0' : 'bg-white/10 text-white hover:bg-white/20 border-0'}>
                                            Get Started Free
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`p-2 rounded-md ${transparentNav ? 'text-white' : 'text-[#1E293B]'}`}
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-900 border-b border-white/10 shadow-lg overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4 flex flex-col">
                            <Link to="/" className="text-slate-300 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
                            <Link to="/" className="text-slate-300 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Features</Link>
                            <div className="h-px bg-white/10 my-2"></div>
                            {currentUser ? (
                                <>
                                    <Link to="/dashboard" className="text-slate-300 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                                    <Button variant="outline" onClick={() => { logout(); setMobileMenuOpen(false); }} className="w-full justify-center border-slate-700 text-slate-300">
                                        Log Out
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-slate-300 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="primary" className="w-full justify-center gradient-button text-white border-0">
                                            Get Started Free
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
