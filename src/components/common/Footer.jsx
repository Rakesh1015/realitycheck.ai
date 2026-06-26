import React from 'react';
import { Target, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-[#1E293B] text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <Target className="h-6 w-6 text-[#8B5CF6]" />
                            <span className="font-heading font-bold text-xl">
                                RealityCheck<span className="text-[#8B5CF6]">.ai</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            Test your business ideas against real-world data in under 60 seconds. Brutally honest insights powered by Claude 3.5.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Github className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-gray-100">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Idea Analyzer</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Location Intelligence</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Market Demand</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-gray-100">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Startup Guides</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-gray-100">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center bg-transparent">
                    <p className="text-sm text-gray-500 bg-transparent">
                        &copy; {new Date().getFullYear()} RealityCheck AI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 mt-4 md:mt-0 text-sm text-gray-500 bg-transparent">
                        Built with <span className="text-red-500 bg-transparent">♥</span> for entrepreneurs
                    </div>
                </div>
            </div>
        </footer>
    );
}
