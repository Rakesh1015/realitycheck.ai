import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import RealityScore from '../components/analysis/RealityScore';
import LocationMap from '../components/analysis/LocationMap';
import SwotAnalysis from '../components/analysis/SwotAnalysis';
import MarketDemandChart from '../components/analysis/MarketDemandChart';
import ViralScore from '../components/analysis/ViralScore';
import { Download, Share2, ArrowLeft, RefreshCw, AlertTriangle, MapPin, Target, TrendingUp, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAnalysisById } from '../services/db';

const TABS = [
    { id: 'idea', label: 'Idea Analysis', icon: Target },
    { id: 'location', label: 'Location Intel', icon: MapPin },
    { id: 'market', label: 'Market Demand', icon: TrendingUp },
    { id: 'viral', label: 'Viral Potential', icon: Zap },
];

const SEVERITY_COLORS = {
    High: 'bg-red-500/10 text-red-400 border-red-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

export default function AnalysisResult() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);
    const [activeTab, setActiveTab] = useState('idea');

    useEffect(() => {
        async function load() {
            setLoading(true);
            // First try sessionStorage (just navigated from NewAnalysis)
            const cached = sessionStorage.getItem('analysisResult');
            if (cached) {
                setData(JSON.parse(cached));
                setLoading(false);
                return;
            }
            // Then try Firestore by ID
            if (id && id !== 'new') {
                try {
                    const doc = await getAnalysisById(id);
                    if (doc) { setData(doc); setLoading(false); return; }
                } catch (e) { console.warn('Firestore fetch failed:', e); }
            }
            // Fallback to rich mock data
            setData(getMockData());
            setLoading(false);
        }
        load();
    }, [id]);

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                    <div className="relative w-20 h-20">
                        <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
                        <div className="absolute inset-0 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-100">Loading Reality Check...</h2>
                    <p className="text-slate-400">Fetching analysis results.</p>
                </div>
            </DashboardLayout>
        );
    }

    const { idea, location, ideaAnalysis = {}, marketAnalysis = {}, viralAnalysis = {}, locationData = {} } = data || {};
    const score = ideaAnalysis.score ?? 74;
    const competitors = locationData?.competitors ?? [];

    return (
        <DashboardLayout>
            {/* Header */}
            <div className="mb-6">
                <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-sky-400 mb-5 transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back to Dashboard
                </Link>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-heading font-bold text-slate-100 line-clamp-2">
                            {idea ? `${idea.slice(0, 60)}${idea.length > 60 ? '...' : ''}` : 'Business Analysis'}
                        </h1>
                        {location && (
                            <div className="flex items-center gap-1.5 mt-1 text-slate-400 text-sm">
                                <MapPin className="h-4 w-4 text-sky-400" />
                                {location}
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm transition-colors">
                            <Share2 className="h-4 w-4" /> Share
                        </button>
                        <Link to="/analysis/new"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 text-sm transition-colors">
                            <RefreshCw className="h-4 w-4" /> New Check
                        </Link>
                    </div>
                </div>
            </div>

            {/* Score + Summary row */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <RealityScore score={score} title="Reality Score" />
                </motion.div>

                <motion.div className="lg:col-span-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                    <Card className="h-full">
                        <h3 className="text-lg font-heading font-bold text-slate-100 mb-3">Executive Summary</h3>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            {ideaAnalysis.executiveSummary || 'Analysis complete. Review the tabs below for detailed insights.'}
                        </p>

                        {ideaAnalysis.actionableAdvice && (
                            <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 flex items-start gap-3">
                                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-amber-300 text-sm mb-1">Actionable Next Step</h4>
                                    <p className="text-sm text-amber-200/80">{ideaAnalysis.actionableAdvice}</p>
                                </div>
                            </div>
                        )}

                        {ideaAnalysis.risks && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {ideaAnalysis.risks.slice(0, 3).map((r, i) => (
                                    <span key={i} className={`text-xs px-2 py-1 rounded-full border ${SEVERITY_COLORS[r.severity] || SEVERITY_COLORS.Medium}`}>
                                        {r.severity} Risk: {r.title}
                                    </span>
                                ))}
                            </div>
                        )}
                    </Card>
                </motion.div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-slate-900/60 rounded-xl border border-slate-800 mb-6 overflow-x-auto">
                {TABS.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-1 justify-center ${activeTab === tab.id
                                ? 'bg-slate-800 text-sky-400 border border-slate-700'
                                : 'text-slate-400 hover:text-slate-200'
                                }`}
                        >
                            <Icon className="h-4 w-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                {activeTab === 'idea' && (
                    <motion.div key="idea" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <SwotAnalysis swot={ideaAnalysis.swot} />
                        <Card>
                            <h3 className="text-lg font-heading font-bold text-slate-100 mb-4 flex items-center gap-2">
                                <ShieldAlert className="h-5 w-5 text-red-400" /> Risk Factors
                            </h3>
                            <div className="space-y-3">
                                {(ideaAnalysis.risks || []).map((risk, i) => (
                                    <div key={i} className="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-slate-200 text-sm">{risk.title}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full border ${SEVERITY_COLORS[risk.severity] || SEVERITY_COLORS.Medium}`}>
                                                {risk.severity}
                                            </span>
                                        </div>
                                        <p className="text-slate-400 text-sm">{risk.description}</p>
                                    </div>
                                ))}
                            </div>
                            {ideaAnalysis.regulatoryHurdles?.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="text-sm font-semibold text-slate-300 mb-2">⚖️ Regulatory Hurdles</h4>
                                    <ul className="space-y-1">
                                        {ideaAnalysis.regulatoryHurdles.map((h, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                                                <span className="text-sky-400 mt-0.5">→</span> {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </Card>
                    </motion.div>
                )}

                {activeTab === 'location' && (
                    <motion.div key="location" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                            <h3 className="text-lg font-heading font-bold text-slate-100 mb-2">Location Intelligence Map</h3>
                            <p className="text-slate-400 text-sm mb-4">Competitors and key POIs within a 5km radius</p>
                            <LocationMap
                                competitors={competitors.slice(0, 20)}
                                center={data.lat && data.lon ? [data.lat, data.lon] : undefined}
                            />
                        </Card>
                        <Card>
                            <h3 className="text-lg font-heading font-bold text-slate-100 mb-4">Nearby Analysis</h3>
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700 text-center">
                                    <p className="text-2xl font-bold text-red-400">{competitors.length}</p>
                                    <p className="text-xs text-slate-400 mt-1">Competitors Found</p>
                                </div>
                                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700 text-center">
                                    <p className="text-2xl font-bold text-sky-400">{locationData?.footfallDrivers?.length ?? 0}</p>
                                    <p className="text-xs text-slate-400 mt-1">Footfall Drivers</p>
                                </div>
                            </div>
                            {competitors.length > 0 ? (
                                <div className="space-y-2 max-h-64 overflow-y-auto">
                                    <h4 className="text-sm font-semibold text-slate-300">Nearby Competitors</h4>
                                    {competitors.slice(0, 8).map((c, i) => (
                                        <div key={i} className="flex items-center gap-2 p-2 bg-slate-900/40 rounded-lg">
                                            <div className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
                                            <span className="text-sm text-slate-300">{c.name}</span>
                                            <span className="text-xs text-slate-500 ml-auto">{c.type}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-slate-400 text-sm">No specific competitor data — location coordinates were not pinpointed. Add a precise address for detailed mapping.</p>
                            )}
                        </Card>
                    </motion.div>
                )}

                {activeTab === 'market' && (
                    <motion.div key="market" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <MarketDemandChart data={marketAnalysis} />
                        <Card>
                            <h3 className="text-lg font-heading font-bold text-slate-100 mb-4">Market Insights</h3>
                            <div className="space-y-3 mb-4">
                                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-slate-400 text-sm">Demand Level</span>
                                    <span className={`font-semibold text-sm ${marketAnalysis.demandLevel === 'High' ? 'text-emerald-400' : marketAnalysis.demandLevel === 'Medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                                        {marketAnalysis.demandLevel || 'N/A'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-slate-400 text-sm">Saturation</span>
                                    <span className="font-semibold text-sm text-slate-200">{marketAnalysis.saturationStatus || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-slate-400 text-sm">Trend</span>
                                    <span className={`font-semibold text-sm ${marketAnalysis.trendDirection === 'Rising' ? 'text-emerald-400' : marketAnalysis.trendDirection === 'Declining' ? 'text-red-400' : 'text-yellow-400'}`}>
                                        {marketAnalysis.trendDirection || 'Stable'}
                                    </span>
                                </div>
                            </div>
                            {marketAnalysis.trendExplanation && (
                                <p className="text-sm text-slate-400 mb-4">{marketAnalysis.trendExplanation}</p>
                            )}
                            {marketAnalysis.blueOceanOpportunities?.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-semibold text-sky-400 mb-2">🌊 Blue Ocean Opportunities</h4>
                                    <ul className="space-y-1">
                                        {marketAnalysis.blueOceanOpportunities.map((o, i) => (
                                            <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-sky-400 mt-0.5 flex-shrink-0" /> {o}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </Card>
                    </motion.div>
                )}

                {activeTab === 'viral' && (
                    <motion.div key="viral" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <ViralScore data={viralAnalysis} />
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
}

function getMockData() {
    return {
        idea: "Urban Vertical Farm — subscription supply to local restaurants",
        location: "Downtown Austin, TX",
        lat: 30.2672, lon: -97.7431,
        ideaAnalysis: {
            score: 82,
            executiveSummary: "The concept demonstrates strong potential in Downtown Austin due to a high density of farm-to-table restaurants. Initial capital for vertical farming equipment and zoning regulations pose moderate risks, but the market trajectory for hyper-local produce is highly favorable.",
            actionableAdvice: "Secure tentative contracts with 3 key restaurants before finalizing any lease agreement. Real revenue commitment de-risks the venture significantly.",
            swot: {
                strengths: ["First-mover in premium hyper-local segment", "Scalable recurring revenue model", "Strong ESG narrative for marketing"],
                weaknesses: ["High upfront capex for equipment", "Dependency on small supplier pool", "Long 60-90 day sales cycle"],
                opportunities: ["Growing farm-to-table trend in Austin", "Government grants for urban agriculture", "Corporate catering expansion potential"],
                threats: ["Established distributors with deep relationships", "Supply chain disruptions", "Local zoning regulation changes"]
            },
            risks: [
                { title: "Capital Burn Rate", description: "Without early revenue, 6-month runway depletes before profitability.", severity: "High" },
                { title: "Market Education Cost", description: "Restaurants need convincing why local > wholesale price.", severity: "Medium" },
                { title: "Seasonal Demand Shifts", description: "Menu changes at restaurants may cause revenue dips.", severity: "Low" }
            ],
            regulatoryHurdles: ["Texas DSHS food handling license required", "City of Austin zoning approval for commercial growing space"]
        },
        marketAnalysis: {
            demandLevel: "High",
            saturationStatus: "Blue Ocean",
            trendDirection: "Rising",
            trendExplanation: "The hyper-local restaurant supply segment is growing at 22% YoY in Austin, driven by consumer demand for transparency. No dominant vertical farm distributor has captured the market.",
            forecast: [
                { year: "Year 1", growth: 22 },
                { year: "Year 2", growth: 38 },
                { year: "Year 3", growth: 61 }
            ],
            blueOceanOpportunities: ["No player combines delivery timing guarantees with hyper-local sourcing", "Corporate catering is entirely underserved by local farms"],
            pivotSuggestions: ["Pivot to subscription meal kit if restaurant market is slow", "Add agri-tourism experiences to boost brand visibility"]
        },
        viralAnalysis: {
            viralityScore: 72,
            viralityCoefficient: 1.4,
            shareabilityFactors: ["Strong sustainability angle", "Visual crop-to-plate content", "Community-driven local pride"],
            platforms: [
                { name: "Instagram", fitScore: 88, reason: "Farm-to-table visual content performs extremely well" },
                { name: "LinkedIn", fitScore: 70, reason: "B2B restaurant partnerships and ESG investor appeal" },
                { name: "Twitter", fitScore: 58, reason: "Food policy and local sourcing debates" },
                { name: "TikTok", fitScore: 65, reason: "Behind-the-scenes grow room tours are highly watchable" },
                { name: "Facebook", fitScore: 42, reason: "Local community groups have moderate value here" }
            ],
            taglines: ["From our farm to your fork — in 24 hours.", "Austin's freshest secret is underground.", "Grow local. Feed local. Scale smarter.", "The farm that fits inside a building.", "We grow it before you order it."],
            contentStrategy: "Lead with time-lapse grow videos and chef reaction content. Partner with 2-3 Austin food influencers for credibility. Use Instagram Reels for discovery, LinkedIn for B2B relationship building.",
            influencerType: "Austin-based food reviewers and sustainable lifestyle creators with 15k-80k followers who prioritize authenticity over polish."
        },
        locationData: { competitors: [], footfallDrivers: [] }
    };
}
