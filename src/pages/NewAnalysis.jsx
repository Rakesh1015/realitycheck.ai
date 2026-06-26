import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import FileUpload from '../components/common/FileUpload';
import { analyzeBusinessIdea, predictMarketDemand, analyzeViralPotential } from '../services/claude';
import { fetchNearbyAmenities } from '../services/openstreetmap';
import { searchLocation } from '../services/geocoding';
import { saveAnalysis } from '../services/db';
import {
    ArrowRight, MapPin, Target, Briefcase, ChevronRight, ChevronLeft,
    Loader2, CheckCircle2, Sparkles, Search, Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
    { id: 1, label: 'Concept', icon: Briefcase },
    { id: 2, label: 'Audience', icon: Target },
    { id: 3, label: 'Location', icon: MapPin },
];

export default function NewAnalysis() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [loadingStatus, setLoadingStatus] = useState('');
    const [formData, setFormData] = useState({ businessIdea: '', targetAudience: '', location: '', lat: null, lon: null });

    // Location autocomplete state
    const [locationQuery, setLocationQuery] = useState('');
    const [locationSuggestions, setLocationSuggestions] = useState([]);
    const [locationLoading, setLocationLoading] = useState(false);
    const debounceRef = useRef(null);
    const insightDebounceRef = useRef(null);

    // Live Insights state
    const [liveInsights, setLiveInsights] = useState('');
    const [isThinking, setIsThinking] = useState(false);

    const handleDocumentProcessed = (text) => {
        setFormData(prev => ({ ...prev, businessIdea: text }));
    };

    // Debounced location search
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        if (!locationQuery || locationQuery.length < 3) {
            setLocationSuggestions([]);
            return;
        }
        debounceRef.current = setTimeout(async () => {
            setLocationLoading(true);
            try {
                const results = await searchLocation(locationQuery);
                setLocationSuggestions(results.slice(0, 5));
            } catch (e) {
                setLocationSuggestions([]);
            } finally {
                setLocationLoading(false);
            }
        }, 500);
    }, [locationQuery]);

    // Debounced Live Insights (Real-time Analysis)
    useEffect(() => {
        if (insightDebounceRef.current) clearTimeout(insightDebounceRef.current);

        const idea = formData.businessIdea.trim();
        if (!idea || idea.length < 20 || step !== 1) {
            setLiveInsights('');
            setIsThinking(false);
            return;
        }

        insightDebounceRef.current = setTimeout(async () => {
            setIsThinking(true);
            try {
                // We'll call Claude directly for a quick streamable vibe check
                const prompt = `You are a startup mentor. Give a 2-sentence "vibe check" on this business idea. Be provocative and honest. 
                Idea: ${idea}`;

                // Note: We'll modify claude.js to export callClaude or a streaming helper
                import('../services/claude').then(async (m) => {
                    if (m.callClaude) {
                        await m.callClaude(prompt, (text) => {
                            setLiveInsights(text);
                            setIsThinking(false);
                        }, 100);
                    }
                }).catch(() => setIsThinking(false));
            } catch (e) {
                setIsThinking(false);
            }
        }, 1500); // 1.5s debounce for insights
    }, [formData.businessIdea, step]);

    const selectLocation = (loc) => {
        const label = loc.display_name || loc.name || locationQuery;
        setFormData(prev => ({ ...prev, location: label, lat: parseFloat(loc.lat), lon: parseFloat(loc.lon) }));
        setLocationQuery(label);
        setLocationSuggestions([]);
    };

    const useCurrentLocation = () => {
        if (!navigator.geolocation) return;
        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude: lat, longitude: lon } = pos.coords;
            try {
                const results = await searchLocation(`${lat},${lon}`);
                const label = results[0]?.display_name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
                setFormData(prev => ({ ...prev, location: label, lat, lon }));
                setLocationQuery(label);
            } catch {
                setFormData(prev => ({ ...prev, location: `${lat.toFixed(4)}, ${lon.toFixed(4)}`, lat, lon }));
                setLocationQuery(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);
            } finally {
                setLocationLoading(false);
                setLocationSuggestions([]);
            }
        }, () => setLocationLoading(false));
    };

    const handleAnalyze = async () => {
        if (!formData.businessIdea || !formData.location) return;
        setLoading(true);

        // Security timeout to prevent eternal loading if everything fails
        const safetyTimeout = setTimeout(() => {
            if (loading) {
                setLoadingStatus('⚠️ This is taking longer than expected. Attempting to finalize...');
            }
        }, 25000);

        try {
            setLoadingStatus('🤖 Claude is starting the deep analysis...');

            // We'll run these in sequence or chunked if needed, but for now concurrent with better status
            const [ideaAnalysis, marketAnalysis, viralAnalysis] = await Promise.all([
                (async () => {
                    const res = await analyzeBusinessIdea(formData.businessIdea, formData.location, formData.targetAudience);
                    setLoadingStatus('📈 Idea analysis complete. Predicting market demand...');
                    return res;
                })(),
                (async () => {
                    const res = await predictMarketDemand(formData.businessIdea, formData.location);
                    setLoadingStatus('🎯 Market demand predicted. Analyzing virality...');
                    return res;
                })(),
                (async () => {
                    const res = await analyzeViralPotential(formData.businessIdea, formData.targetAudience);
                    setLoadingStatus('🔥 Virality potential assessed...');
                    return res;
                })(),
            ]);

            let locationData = null;
            if (formData.lat && formData.lon) {
                setLoadingStatus('🗺️ Fetching local competitor data from OpenStreetMap...');
                try {
                    // OSM can be slow, if it fails we still want to show the AI results
                    locationData = await fetchNearbyAmenities(formData.lat, formData.lon, 5000);
                } catch (e) {
                    console.warn('OSM fetch failed or timed out:', e);
                }
            }

            const result = {
                idea: formData.businessIdea,
                location: formData.location,
                targetAudience: formData.targetAudience,
                lat: formData.lat,
                lon: formData.lon,
                ideaAnalysis,
                marketAnalysis,
                viralAnalysis,
                locationData,
                createdAt: new Date().toISOString(),
            };

            // Save to sessionStorage
            sessionStorage.setItem('analysisResult', JSON.stringify(result));

            let docId = 'new';
            if (user) {
                setLoadingStatus('💾 Finalizing and saving your report...');
                try {
                    docId = await saveAnalysis(user.uid, result);
                } catch (e) {
                    console.warn('Failed to save to Firestore:', e);
                }
            }

            clearTimeout(safetyTimeout);
            navigate(`/analysis/${docId}`);
        } catch (error) {
            clearTimeout(safetyTimeout);
            console.error('Analysis failed:', error);
            setLoadingStatus('❌ Analysis failed. Reverting to concept...');
            setTimeout(() => {
                setLoading(false);
                setLoadingStatus('');
            }, 25000); // Give user time to read the error
        }
    };

    const stepVariants = {
        enter: (dir) => ({ opacity: 0, x: dir > 0 ? 30 : -30 }),
        center: { opacity: 1, x: 0 },
        exit: (dir) => ({ opacity: 0, x: dir > 0 ? -30 : 30 }),
    };
    const [direction, setDirection] = useState(1);
    const goNext = () => { setDirection(1); setStep(s => Math.min(s + 1, 3)); };
    const goBack = () => { setDirection(-1); setStep(s => Math.max(s - 1, 1)); };

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-heading font-bold text-slate-100 mb-2">New Reality Check</h1>
                    <p className="text-slate-400">Follow the steps to validate your business idea with AI and real-world data.</p>
                </div>

                {/* Progress Tracker */}
                <div className="flex items-center justify-between mb-12 relative px-2">
                    <div className="absolute left-0 right-0 top-5 h-1 bg-slate-800 rounded-full -z-10" />
                    <div
                        className="absolute left-0 top-5 h-1 bg-gradient-to-r from-sky-500 to-purple-500 -z-10 rounded-full transition-all duration-500"
                        style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
                    />
                    {STEPS.map((s) => {
                        const Icon = s.icon;
                        return (
                            <div key={s.id} className="flex flex-col items-center gap-2">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2 ${step > s.id
                                    ? 'bg-sky-500 border-sky-500 text-white'
                                    : step === s.id
                                        ? 'bg-slate-900 border-sky-500 text-sky-400 shadow-lg shadow-sky-500/20'
                                        : 'bg-slate-900 border-slate-700 text-slate-500'
                                    }`}>
                                    {step > s.id ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                                </div>
                                <span className={`text-xs font-medium ${step >= s.id ? 'text-slate-200' : 'text-slate-500'}`}>{s.label}</span>
                            </div>
                        );
                    })}
                </div>

                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-xl min-h-[420px] flex flex-col relative overflow-hidden backdrop-blur-sm">

                    <AnimatePresence mode="wait" custom={direction}>
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                custom={direction}
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="flex-1 p-8"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="p-2 bg-sky-500/10 border border-sky-500/20 rounded-lg">
                                        <Briefcase className="h-5 w-5 text-sky-400" />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-100">What's your business idea?</h2>
                                </div>
                                <p className="text-sm text-slate-400 mb-6">Describe what you want to build, or upload your pitch deck to let Claude extract the concept.</p>
                                <div className="space-y-5">
                                    <FileUpload onFileProcessed={handleDocumentProcessed} />
                                    <div className="relative flex items-center py-1">
                                        <div className="flex-grow border-t border-slate-700" />
                                        <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">Or type it manually</span>
                                        <div className="flex-grow border-t border-slate-700" />
                                    </div>
                                    <textarea
                                        value={formData.businessIdea}
                                        onChange={(e) => setFormData({ ...formData, businessIdea: e.target.value })}
                                        placeholder="e.g., A subscription-based mobile car detailing service that uses eco-friendly, waterless products for busy urban professionals..."
                                        className="w-full h-36 p-4 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none resize-none text-slate-100 placeholder-slate-500 transition-all"
                                    />

                                    {/* Live Insights Section */}
                                    <div className={`mt-4 p-4 rounded-xl border transition-all duration-500 ${liveInsights || isThinking ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                                        <div className="flex items-center gap-2 mb-2 text-sky-400 font-medium text-sm">
                                            <Sparkles className={`h-4 w-4 ${isThinking ? 'animate-spin' : 'animate-pulse'}`} />
                                            <span>Claude's Instant Gut Check</span>
                                        </div>
                                        <p className="text-slate-300 text-sm leading-relaxed italic">
                                            {isThinking && !liveInsights ? 'Tapping into the global market matrix...' : liveInsights}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                custom={direction}
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="flex-1 p-8"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                                        <Target className="h-5 w-5 text-purple-400" />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-100">Who is your target audience?</h2>
                                </div>
                                <p className="text-sm text-slate-400 mb-6">Be as specific as possible. The more details you give, the better the AI can predict viral potential and platform fit.</p>
                                <textarea
                                    value={formData.targetAudience}
                                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                                    placeholder="e.g., Busy tech professionals aged 25-40 in metros who value convenience and sustainability, primarily using Instagram and LinkedIn..."
                                    className="w-full h-36 p-4 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none text-slate-100 placeholder-slate-500 transition-all"
                                />
                                <p className="text-xs text-slate-500 mt-2">💡 Optional but highly recommended — improves viral analysis quality</p>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                custom={direction}
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="flex-1 p-8"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                                        <MapPin className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-100">Where are you launching?</h2>
                                </div>
                                <p className="text-sm text-slate-400 mb-6">We use OpenStreetMap to analyze real competitor density and footfall in this exact area.</p>

                                <div className="space-y-3">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        {locationLoading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 animate-spin" />}
                                        <input
                                            type="text"
                                            value={locationQuery}
                                            onChange={(e) => {
                                                setLocationQuery(e.target.value);
                                                if (e.target.value !== formData.location) {
                                                    setFormData(prev => ({ ...prev, location: '', lat: null, lon: null }));
                                                }
                                            }}
                                            placeholder="Search for a city, neighborhood, or address..."
                                            className="w-full pl-10 pr-10 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-slate-100 placeholder-slate-500 transition-all"
                                        />
                                        {locationSuggestions.length > 0 && (
                                            <div className="absolute z-50 top-full mt-2 left-0 right-0 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                                                {locationSuggestions.map((loc, i) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => selectLocation(loc)}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 border-b border-slate-800 last:border-0 transition-colors flex items-center gap-2"
                                                    >
                                                        <MapPin className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                                                        <span className="line-clamp-1">{loc.display_name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={useCurrentLocation}
                                        disabled={locationLoading}
                                        className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
                                    >
                                        <Navigation className="h-4 w-4" />
                                        Use my current location
                                    </button>

                                    {formData.location && (
                                        <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                                            <span className="text-sm text-emerald-300 line-clamp-1">{formData.location}</span>
                                        </div>
                                    )}
                                    <p className="text-xs text-slate-500">We'll retrieve competitor and footfall data from a 5km radius around this location.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Bottom Nav */}
                    <div className="px-8 pb-8 pt-4 border-t border-slate-800 flex justify-between items-center">
                        <button
                            onClick={goBack}
                            disabled={step === 1 || loading}
                            className={`flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                        >
                            <ChevronLeft className="h-4 w-4" /> Back
                        </button>

                        {loading ? (
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex items-center gap-2 text-sky-400">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span className="text-sm font-medium">{loadingStatus || 'Analyzing...'}</span>
                                </div>
                            </div>
                        ) : step < 3 ? (
                            <button
                                onClick={goNext}
                                disabled={step === 1 && !formData.businessIdea}
                                className="gradient-button text-white font-medium px-6 py-2.5 rounded-lg flex items-center gap-2 border-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-500/20 text-sm"
                            >
                                Next <ChevronRight className="h-4 w-4" />
                            </button>
                        ) : (
                            <button
                                onClick={handleAnalyze}
                                disabled={!formData.location}
                                className="gradient-button text-white font-semibold px-8 py-2.5 rounded-lg flex items-center gap-2 border-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-500/20"
                            >
                                <Sparkles className="h-4 w-4" />
                                Analyze Now
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
