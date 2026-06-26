import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, CreditCard, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out:', error);
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-heading font-bold text-[#1E293B]">Profile Settings</h1>
                <p className="text-[#64748B] mt-1">Manage your account details and subscription.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Profile Details */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-16 w-16 bg-indigo-100 text-[#6366F1] rounded-full flex items-center justify-center font-bold text-2xl uppercase">
                                {currentUser?.email?.charAt(0) || 'U'}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#1E293B]">Personal Information</h2>
                                <p className="text-sm text-gray-500">Update your photo and basic details</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="First Name" defaultValue={currentUser?.displayName?.split(' ')[0] || ''} icon={User} />
                                <Input label="Last Name" defaultValue={currentUser?.displayName?.split(' ')[1] || ''} icon={User} />
                            </div>
                            <Input label="Email Address" defaultValue={currentUser?.email || ''} icon={Mail} disabled />

                            <div className="pt-4 flex justify-end gap-3">
                                <Button variant="outline">Cancel</Button>
                                <Button>Save Changes</Button>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3 mb-6">
                            <Shield className="h-6 w-6 text-[#1E293B]" />
                            <h2 className="text-xl font-bold text-[#1E293B]">Security</h2>
                        </div>

                        <div className="space-y-4">
                            <Input label="Current Password" type="password" placeholder="••••••••" icon={Shield} />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="New Password" type="password" placeholder="••••••••" icon={Shield} />
                                <Input label="Confirm New Password" type="password" placeholder="••••••••" icon={Shield} />
                            </div>
                            <div className="pt-4 flex justify-end">
                                <Button variant="secondary">Update Password</Button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar / Settings */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-[#1E293B] to-slate-800 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <CreditCard className="h-6 w-6 text-indigo-400" />
                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20">Pro Plan</span>
                        </div>
                        <h3 className="text-lg font-bold mb-1">RealityCheck Pro</h3>
                        <p className="text-sm text-slate-300 mb-6">Unlimited analyses and advanced AI metrics.</p>
                        <Button variant="primary" className="w-full bg-white text-[#1E293B] hover:bg-gray-50 border-none shadow-sm">
                            Manage Subscription
                        </Button>
                    </Card>

                    <Card>
                        <div className="space-y-2">
                            <button onClick={handleLogout} className="flex items-center gap-3 w-full p-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium">
                                <LogOut className="h-5 w-5" /> Sign Out
                            </button>
                        </div>
                    </Card>
                </div>

            </div>
        </DashboardLayout>
    );
}
