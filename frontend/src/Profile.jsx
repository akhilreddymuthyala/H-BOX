import React, { useState, useEffect } from 'react';
import { User, Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from './api';

const Profile = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        school_name: '',
        school_address: '',
        preferred_lunch_type: 'Veg',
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
                name: data.name ?? '',
                email: data.email ?? '',
                phone: data.phone ?? '',
                address: data.address ?? '',
                school_name: data.school_name ?? '',
                school_address: data.school_address ?? '',
                preferred_lunch_type: data.preferred_lunch_type ?? 'Veg',
                created_at: data.created_at ?? ''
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
                address: profile.address,
                school_name: profile.school_name,
                school_address: profile.school_address,
                preferred_lunch_type: profile.preferred_lunch_type
            });
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to update profile' });
        } finally {
            setSaving(false);
        }
    };

    const getInitials = (name) => {
        if (!name || !name.trim()) return '';
        return name.trim().split(/\s+/).map(n => n[0]).slice(0, 2).join('').toUpperCase();
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pb-10">
            {/* Profile Header */}
            <div className="bg-gray-50 pt-12 pb-14 px-6 border-b border-gray-100">
                <button
                    onClick={() => navigate('/')}
                    className="absolute top-12 left-6 p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center text-center pt-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center border border-gray-100">
                        {profile.name ? (
                            <span className="text-xl font-bold text-gray-700">{getInitials(profile.name)}</span>
                        ) : (
                            <User className="w-10 h-10 text-gray-400" />
                        )}
                    </div>
                    <h1 className="text-xl font-bold text-black">{profile.name || 'Your Profile'}</h1>
                    {profile.created_at && (
                        <p className="text-gray-500 text-sm mt-1">Customer since {new Date(profile.created_at).toLocaleDateString()}</p>
                    )}
                </div>
            </div>

            {/* Profile Form */}
            <div className="px-6 mt-6">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    {message.text && (
                        <div className={`mb-5 p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-gray-100 text-gray-800' : 'bg-red-50 text-red-600'}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleUpdate} className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={profile.name}
                                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                placeholder="Parent / Guardian full name"
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-gray-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={profile.email}
                                disabled
                                placeholder="Used for order updates and receipts"
                                className="w-full px-4 py-3.5 bg-gray-100 border border-gray-100 rounded-xl cursor-not-allowed font-medium text-gray-500"
                            />
                            <p className="text-xs text-gray-400 mt-1">Used for order updates and receipts</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                value={profile.phone || ''}
                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                placeholder="Reachable during delivery hours"
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-gray-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                            />
                            <p className="text-xs text-gray-400 mt-1">Reachable during delivery hours</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                Home Address
                            </label>
                            <textarea
                                value={profile.address || ''}
                                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                placeholder="House No, Street, Area, City, Pincode"
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-gray-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400 min-h-[88px] resize-none"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                School Name
                            </label>
                            <input
                                type="text"
                                value={profile.school_name || ''}
                                onChange={(e) => setProfile({ ...profile, school_name: e.target.value })}
                                placeholder="e.g. St. Xavier's High School"
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-gray-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                                School Address
                            </label>
                            <textarea
                                value={profile.school_address || ''}
                                onChange={(e) => setProfile({ ...profile, school_address: e.target.value })}
                                placeholder="Full address of the school"
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-black/5 focus:border-gray-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400 min-h-[88px] resize-none"
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full bg-black hover:bg-gray-800 active:bg-gray-900 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2.5 disabled:opacity-50"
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

export default Profile;
