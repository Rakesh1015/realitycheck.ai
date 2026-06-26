import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            // Simulated reset for independent app
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSent(true);
        } catch (err) {
            setError('Failed to send reset email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0B1120] flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background glows */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 text-sm mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to Login
                </Link>

                <div className="p-10 rounded-2xl border border-slate-700 bg-slate-800/50 backdrop-blur-xl shadow-2xl">
                    {sent ? (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-100 mb-2">Check your inbox</h2>
                            <p className="text-slate-400 mb-6">We sent a password reset link to <span className="text-sky-400">{email}</span></p>
                            <Link to="/login" className="text-sky-400 hover:text-sky-300 text-sm font-medium transition-colors">
                                Return to login →
                            </Link>
                        </motion.div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="w-14 h-14 bg-sky-500/10 border border-sky-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <Mail className="h-7 w-7 text-sky-400" />
                                </div>
                                <h1 className="text-2xl font-heading font-bold text-slate-100 mb-2">Forgot Password?</h1>
                                <p className="text-slate-400 text-sm">Enter your email and we'll send you a reset link.</p>
                            </div>

                            {error && (
                                <div className="mb-5 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none text-slate-100 placeholder-slate-500 transition-all"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full gradient-button text-white font-medium py-3 rounded-lg disabled:opacity-70 flex justify-center items-center h-12 border-0 shadow-lg shadow-sky-500/20"
                                >
                                    {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : 'Send Reset Link'}
                                </button>
                            </form>

                            <p className="mt-6 text-center text-sm text-slate-400">
                                Remember your password?{' '}
                                <Link to="/login" className="text-sky-400 hover:text-sky-300 font-medium transition-colors">Log in</Link>
                            </p>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
