import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, User, LogOut, Target } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'New Analysis', path: '/analysis/new', icon: PlusCircle },
        { name: 'History', path: '/history', icon: History },
        { name: 'Profile', path: '/profile', icon: User },
    ];

    return (
        <div className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen flex flex-col fixed left-0 top-0">
            <div className="p-6">
                <NavLink to="/" className="flex items-center gap-2 mb-8">
                    <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                        <Target className="h-6 w-6 text-sky-400" />
                    </div>
                    <span className="font-heading font-bold text-xl text-slate-100">
                        RealityCheck<span className="text-sky-400">.ai</span>
                    </span>
                </NavLink>

                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                                    }`
                                }
                            >
                                <Icon className="h-5 w-5" />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className="p-6 mt-auto border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                    Log Out
                </button>
            </div>
        </div>
    );
}
