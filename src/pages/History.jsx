import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, ArrowRight, Target } from 'lucide-react';

export default function History() {
    const historyData = [
        { id: '1', title: 'Urban Vertical Farm', type: 'Agriculture/Tech', location: 'Austin, TX', date: 'Oct 24, 2023', score: 82, status: 'Completed' },
        { id: '2', title: 'AI Developer Assistant', type: 'SaaS', location: 'San Francisco, CA', date: 'Oct 18, 2023', score: 95, status: 'Completed' },
        { id: '3', title: 'Luxury Pet Bakery', type: 'Retail', location: 'Miami, FL', date: 'Sep 30, 2023', score: 45, status: 'Completed' },
        { id: '4', title: 'Mobile Gym Service', type: 'Fitness', location: 'Denver, CO', date: 'Sep 15, 2023', score: 68, status: 'Completed' },
        { id: '5', title: 'Sustainable Shoe Brand', type: 'E-commerce', location: 'Global', date: 'Aug 22, 2023', score: 74, status: 'Completed' },
    ];

    return (
        <DashboardLayout>
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-[#1E293B]">Analysis History</h1>
                    <p className="text-[#64748B] mt-1">Review your past business validations and reality checks.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by idea or location..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse leading-normal bg-white">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-[#64748B] text-sm uppercase font-semibold">
                                <th className="px-6 py-4">Business Idea</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Score</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {historyData.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors group text-sm">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-[#1E293B] mb-1">{item.title}</div>
                                        <div className="text-gray-500 text-xs">{item.type}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-4 w-4 text-gray-400" /> {item.location}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4 text-gray-400" /> {item.date}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-bold
                      ${item.score >= 80 ? 'bg-green-100 text-green-800' :
                                                item.score >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                            {item.score}/100
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link to={`/analysis/${item.id}`}>
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                View <ArrowRight className="ml-1 h-4 w-4" />
                                            </Button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
