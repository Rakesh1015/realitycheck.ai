import React from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { PlusCircle, TrendingUp, AlertTriangle, CheckCircle2, Clock, MapPin, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
    const { currentUser } = useAuth();

    // Mock data - replace with actual Firebase fetching later
    const stats = [
        { name: 'Total Analyses', value: '12', icon: TrendingUp, color: 'text-sky-400', bg: 'bg-sky-500/10 border border-sky-500/20' },
        { name: 'High Potential Ideas', value: '4', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border border-emerald-500/20' },
        { name: 'Critical Risks Found', value: '7', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10 border border-red-500/20' },
        { name: 'Avg. Reality Score', value: '68/100', icon: Target, color: 'text-purple-400', bg: 'bg-purple-500/10 border border-purple-500/20' },
    ];

    const recentAnalyses = [
        { id: '1', title: 'Urban Vertical Farm', location: 'Austin, TX', score: 82, date: '2 days ago', status: 'completed' },
        { id: '2', title: 'AI Developer Assistant', location: 'San Francisco, CA', score: 95, date: '1 week ago', status: 'completed' },
        { id: '3', title: 'Luxury Pet Bakery', location: 'Miami, FL', score: 45, date: '2 weeks ago', status: 'completed' },
    ];

    return (
        <DashboardLayout>
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-slate-100">
                        Welcome back, {currentUser?.displayName || 'Builder'}
                    </h1>
                    <p className="text-slate-400 mt-1">
                        Here's the reality check on your latest business ideas.
                    </p>
                </div>
                <Link to="/analysis/new">
                    <Button size="lg" className="gradient-button text-white border-0 shadow-lg shadow-sky-500/20">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        New Analysis
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon || Target;
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            key={stat.name}
                        >
                            <Card>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-400">{stat.name}</p>
                                        <p className="text-2xl font-bold text-slate-100 mt-1">{stat.value}</p>
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                                        <Icon className={`h-6 w-6 ${stat.color}`} />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>

            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-heading font-bold text-slate-100">Recent Analyses</h2>
                    <Link to="/history" className="text-sky-400 hover:text-sky-300 text-sm font-medium transition-colors">
                        View All
                    </Link>
                </div>

                <div className="bg-slate-800/50 border text-left border-slate-700 rounded-2xl shadow-sm overflow-hidden backdrop-blur-sm">
                    {recentAnalyses.length > 0 ? (
                        <div className="divide-y divide-slate-700">
                            {recentAnalyses.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + idx * 0.1 }}
                                    key={item.id}
                                    className="p-6 hover:bg-slate-700/30 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                                >
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-slate-100 mb-1">{item.title}</h3>
                                        <div className="flex items-center gap-4 text-sm text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                {item.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {item.date}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="text-center">
                                            <p className="text-sm text-slate-400">Reality Score</p>
                                            <span className={`text-xl font-bold ${item.score >= 80 ? 'text-emerald-400' : item.score >= 60 ? 'text-yellow-400' : 'text-red-400'
                                                }`}>
                                                {item.score}<span className="text-sm text-slate-500">/100</span>
                                            </span>
                                        </div>

                                        <Link to={`/analysis/${item.id}`}>
                                            <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">View Report</Button>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target className="h-8 w-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-200 mb-1">No analyses yet</h3>
                            <p className="text-slate-400 mb-6">Start by validating your first business idea.</p>
                            <Link to="/analysis/new">
                                <Button className="gradient-button text-white border-0">Create First Analysis</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
