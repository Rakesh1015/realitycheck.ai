import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Failed to sign in. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    }

    async function handleGoogleSignIn() {
        try {
            setError('');
            setLoading(true);
            await loginWithGoogle();
            navigate('/dashboard');
        } catch (err) {
            setError('Google sign-in failed.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex bg-[#0B1120]">
            {/* Left side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative overflow-hidden">

                {/* Decorative background blobs */}
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-sky-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md glass-card p-10 rounded-2xl relative z-10 border border-slate-700 shadow-2xl bg-slate-800/50 backdrop-blur-xl"
                >
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-heading font-bold text-slate-100 mb-2 drop-shadow-sm">Welcome Back</h1>
                        <p className="text-slate-400">Sign in to continue testing your ideas.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border-l-4 border-red-500 rounded flex items-center gap-3">
                            <AlertCircle className="text-red-500 h-5 w-5 flex-shrink-0" />
                            <p className="text-sm text-red-200">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all outline-none text-slate-100 placeholder-slate-500"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all outline-none text-slate-100 placeholder-slate-500"
                                    placeholder="••••••••"
                                />
                            </div>
                            <div className="mt-2 text-right">
                                <Link to="/forgot-password" className="text-sm text-sky-400 hover:text-sky-300 transition-colors">
                                    Forgot password?
                                </Link>
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full gradient-button text-white font-medium py-3 rounded-lg disabled:opacity-70 flex justify-center items-center h-12 shadow-lg shadow-sky-500/20 border-0"
                        >
                            {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : 'Log In'}
                        </button>
                    </form>

                    <div className="mt-8 flex items-center">
                        <div className="flex-1 border-t border-slate-700"></div>
                        <p className="px-4 text-sm text-slate-500 bg-transparent">Or continue with</p>
                        <div className="flex-1 border-t border-slate-700"></div>
                    </div>

                    <button
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                        className="mt-6 w-full flex items-center justify-center gap-3 bg-slate-800/50 border border-slate-700 text-slate-200 font-medium py-3 rounded-lg hover:bg-slate-700 transition-colors h-12 shadow-sm relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <svg viewBox="0 0 24 24" className="w-5 h-5 relative z-10" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        <span className="relative z-10">Google</span>
                    </button>

                    <p className="mt-8 text-center text-sm text-slate-400">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-sky-400 font-medium hover:text-sky-300 hover:underline transition-colors">
                            Sign up
                        </Link>
                    </p>
                </motion.div>
            </div>

            {/* Right side - Visual */}
            <div className="hidden lg:flex w-1/2 bg-[#050B14] text-white flex-col justify-center items-center p-12 relative overflow-hidden border-l border-slate-800">
                {/* Subtle grid pattern background */}
                <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #1e293b 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                {/* Glowing gradients */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]"></div>

                <div className="z-10 max-w-lg relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="mb-8 p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="flex items-center gap-4 mb-4 relative z-10">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center p-[1px] bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                                    <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-bold text-xl text-emerald-400">
                                        88
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-slate-100">Reality Score</h3>
                                    <p className="text-slate-400 text-sm">Excellent Viability</p>
                                </div>
                            </div>
                            <div className="space-y-3 relative z-10">
                                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '88%' }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"
                                    ></motion.div>
                                </div>
                                <div className="h-2 bg-slate-700 rounded-full overflow-hidden w-3/4">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '60%' }}
                                        transition={{ duration: 1, delay: 0.7 }}
                                        className="h-full bg-gradient-to-r from-sky-500 to-blue-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]"
                                    ></motion.div>
                                </div>
                            </div>
                        </div>

                        <h2 className="text-4xl font-heading font-bold mb-4 text-slate-100 drop-shadow-sm">Validate your next big idea.</h2>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Join thousands of entrepreneurs using AI and real-world data to test their business concepts before investing time and money.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
