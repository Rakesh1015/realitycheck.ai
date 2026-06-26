import React from 'react';
import Card from '../common/Card';
import { Target } from 'lucide-react';

export default function RealityScore({ score, title }) {
    // Determine color based on score
    let colorClass = 'text-green-500';
    let bgClass = 'bg-green-50';
    let message = 'High viability! Market conditions are favorable.';

    if (score < 50) {
        colorClass = 'text-red-500';
        bgClass = 'bg-red-50';
        message = 'High risk. Re-evaluate core assumptions or location.';
    } else if (score < 80) {
        colorClass = 'text-yellow-500';
        bgClass = 'bg-yellow-50';
        message = 'Moderate potential. Address key risks to improve chances.';
    }

    // Calculate SVG stroke offset
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <Card className="flex flex-col items-center justify-center text-center p-8">
            <h3 className="text-xl font-heading font-bold text-[#1E293B] mb-2">{title}</h3>
            <p className="text-[#64748B] text-sm mb-6">Overall Reality Score</p>

            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                <svg className="transform -rotate-90 w-48 h-48">
                    <circle
                        cx="96"
                        cy="96"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-gray-100"
                    />
                    <circle
                        cx="96"
                        cy="96"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className={`${colorClass} transition-all duration-1000 ease-out`}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                    <span className={`text-5xl font-bold ${colorClass}`}>{score}</span>
                    <span className="text-sm text-gray-400 font-medium mt-1">out of 100</span>
                </div>
            </div>

            <div className={`px-4 py-3 rounded-xl ${bgClass} flex items-start gap-3 w-full text-left`}>
                <Target className={`h-5 w-5 ${colorClass} shrink-0 mt-0.5`} />
                <div>
                    <h4 className={`font-semibold ${colorClass}`}>Verdict</h4>
                    <p className="text-sm text-gray-700 mt-1">{message}</p>
                </div>
            </div>
        </Card>
    );
}
