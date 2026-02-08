import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Bike, Hash, MapPin, Save, ArrowLeft, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from './api';
import { useAuth } from './AuthContext.jsx';

const RaiderProfile = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        vehicle_type: '',
        vehicle_number: '',
        operating_area: '',
        created_at: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/profile');
            const data = response.data;
            setProfile({
                name: data.name || '',
                email: data.email || '',
                phone: data.phone || '',
                vehicle_type: data.vehicle_type || '',
                vehicle_number: data.vehicle_number || '',
                operating_area: data.operating_area || data.address || '',
                created_at: data.created_at || ''
            });
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to load profile' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            await api.put('/profile', {
                name: profile.name,
                phone: profile.phone,
                address: profile.operating_area,
                vehicle_type: profile.vehicle_type,
                vehicle_number: profile.vehicle_number,
                operating_area: profile.operating_area
            });
            setMessage({ type: 'success', text: 'Profile updated successfully' });
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to update profile' });
        } finally {
            setSaving(false);
        }
    };

    const getInitials = (name) => {
        if (!name || !name.trim()) return 'RP';
        return name.trim().split(/\s+/).map(n => n[0]).slice(0, 2).join('').toUpperCase();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pb-10">
            {/* Header */}
            <div className="px-6 pt-16 pb-8 border-b border-white/10">
                <button
                    onClick={() => navigate('/rider')}
                    className="mb-6 p-2 -ml-2 bg-white/5 rounded-full text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>

                {/* Profile Header */}
                <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/10 mb-4">
                        <span className="text-2xl font-black text-white">{getInitials(profile.name)}</span>
                    </div>
                    <h1 className="text-2xl font-black">{profile.name || 'Raider'}</h1>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <p className="text-gray-400 text-sm font-bold">Active & Online</p>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-bold">4.9</span>
                    </div>
                </div>
            </div>

            {/* Profile Form */}
            <div className="px-6 mt-8">
                <div className="bg-white/5 rounded-[24px] p-6 border border-white/5">
                    {message.text && (
                        <div className={`mb-6 p-4 rounded-2xl text-sm font-bold ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleUpdate} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <User className="w-3.5 h-3.5" /> Full Name
                            </label>
                            <input
                                type="text"
                                value={profile.name}
                                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                placeholder="Enter your full legal name"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-white/20 focus:border-white/20 outline-none transition-all font-medium text-white placeholder:text-gray-500"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5" /> Phone Number
                            </label>
                            <input
                                type="tel"
                                value={profile.phone || ''}
                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                placeholder="e.g. +91 9XXXXXXXXX"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-white/20 focus:border-white/20 outline-none transition-all font-medium text-white placeholder:text-gray-500"
                            />
                        </div>

                        <div className="space-y-2 opacity-80">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5" /> Email Address
                            </label>
                            <input
                                type="email"
                                value={profile.email}
                                disabled
                                placeholder="name@example.com"
                                className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl cursor-not-allowed font-medium text-gray-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Bike className="w-3.5 h-3.5" /> Vehicle Type
                            </label>
                            <input
                                type="text"
                                value={profile.vehicle_type || ''}
                                onChange={(e) => setProfile({ ...profile, vehicle_type: e.target.value })}
                                placeholder="Bike / Cycle / EV"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-white/20 focus:border-white/20 outline-none transition-all font-medium text-white placeholder:text-gray-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Hash className="w-3.5 h-3.5" /> Vehicle Number
                            </label>
                            <input
                                type="text"
                                value={profile.vehicle_number || ''}
                                onChange={(e) => setProfile({ ...profile, vehicle_number: e.target.value })}
                                placeholder="e.g. TS09AB1234"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-white/20 focus:border-white/20 outline-none transition-all font-medium text-white placeholder:text-gray-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5" /> Operating Area
                            </label>
                            <input
                                type="text"
                                value={profile.operating_area || ''}
                                onChange={(e) => setProfile({ ...profile, operating_area: e.target.value })}
                                placeholder="Preferred delivery zone or locality"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-white/20 focus:border-white/20 outline-none transition-all font-medium text-white placeholder:text-gray-500"
                            />
                        </div>

                        <div className="pt-4 space-y-3">
                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {saving ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        <Save className="w-5 h-5" />
                                        <span>Save Changes</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RaiderProfile;
