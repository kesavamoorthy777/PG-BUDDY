"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

interface UserProfile {
    email: string;
    full_name?: string;
    avatar_url?: string;
}

interface Stats {
    savedCount: number;
    latestBooking?: {
        name: string;
        created_at: string;
        status: string;
    };
}

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [stats, setStats] = useState<Stats>({ savedCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProfile();
    }, []);

    async function getProfile() {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push("/auth");
                return;
            }

            setProfile({
                email: user.email!,
                full_name: user.user_metadata?.full_name || user.email?.split('@')[0],
                avatar_url: user.user_metadata?.avatar_url
            });

            // Fetch Stats
            const [savedRes, bookingRes] = await Promise.all([
                supabase.from('saved_properties').select('id', { count: 'exact' }).eq('user_id', user.id),
                supabase.from('bookings').select('id, property_id, status, created_at, properties(name)').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1)
            ]);

            setStats({
                savedCount: savedRes.count || 0,
                latestBooking: bookingRes.data?.[0] ? {
                    name: (bookingRes.data[0].properties as any).name,
                    created_at: bookingRes.data[0].created_at,
                    status: bookingRes.data[0].status
                } : undefined
            });

        } catch (error) {
            console.error("Error loading profile:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        await supabase.auth.signOut();
        router.push("/auth");
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center font-black text-primary-600 animate-pulse text-2xl">
                AURA LOADING...
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="max-w-6xl mx-auto py-24 lg:py-32 px-4 sm:px-6 lg:px-8 pb-32 mt-16 md:mt-0">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Profile Summary Card */}
                    <div className="w-full lg:w-96 flex-shrink-0">
                        <div className="glass p-10 border-white/40 border shadow-premium-lg text-center rounded-[3rem]">
                            <div className="relative inline-block mb-10">
                                <div className="w-44 h-44 rounded-full overflow-hidden border-8 border-white shadow-2xl mx-auto ring-1 ring-gray-100">
                                    <Image
                                        src={profile?.avatar_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"}
                                        alt="Profile"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <button className="absolute bottom-2 right-2 w-12 h-12 glass rounded-2xl flex items-center justify-center shadow-xl border border-white/50 text-primary-600 hover:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                </button>
                            </div>

                            <h1 className="text-3xl font-black mb-2 tracking-tight">{profile?.full_name}</h1>
                            <p className="text-gray-500 font-medium mb-10 opacity-70 italic">{profile?.email}</p>

                            <div className="flex flex-col gap-3">
                                <button className="btn btn-primary py-4 rounded-2xl font-bold shadow-xl shadow-primary-500/10">Manage Account</button>
                                <button onClick={handleLogout} className="btn bg-red-50 text-red-600 py-4 font-bold rounded-2xl hover:bg-red-100 transition-all">Sign Out</button>
                            </div>
                        </div>
                    </div>

                    {/* Stats & Activity */}
                    <div className="flex-1 space-y-12">
                        {/* Highlights Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Link href="/saved" className="card-premium p-10 group bg-white/40 backdrop-blur-sm border-white/60">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-primary-100/50 flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform shadow-inner">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                                    </div>
                                    <span className="text-5xl font-black text-gray-900 tracking-tighter">{stats.savedCount}</span>
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight mb-2">Wishlisted Stays</h3>
                                <p className="text-gray-500 font-medium opacity-70">Premium selections you&apos;ve bookmarked for later.</p>
                            </Link>

                            <Link href="/bookings" className="card-premium p-10 group bg-white/40 backdrop-blur-sm border-white/60">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-success-50 flex items-center justify-center text-success-700 group-hover:scale-110 transition-transform shadow-inner">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                    </div>
                                    <span className="text-xs font-black bg-success-50 text-success-700 px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-sm">Secured</span>
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight mb-2">Active Booking</h3>
                                <p className="text-primary-600 font-bold mt-1 truncate">{stats.latestBooking?.name || "No confirmed bookings yet"}</p>
                            </Link>
                        </div>

                        {/* Recent Activity / Details */}
                        <div className="glass p-12 border-white/40 shadow-premium-lg rounded-[3rem]">
                            <h3 className="text-2xl font-bold mb-10 tracking-tight">Account Aura Status</h3>
                            <div className="space-y-8">
                                <div className="flex items-center justify-between p-8 bg-white/60 border border-white/80 rounded-[2rem] shadow-sm">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-primary-600 shadow-inner">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-xl font-bold text-gray-900 tracking-tight mb-1">Aura Level 1</p>
                                            <p className="text-sm font-medium text-gray-500 italic">Early member benefits unlocked</p>
                                        </div>
                                    </div>
                                    <button className="text-primary-600 font-black text-[10px] uppercase tracking-widest bg-primary-50 px-4 py-2 rounded-xl hover:bg-primary-100 transition-colors">See Perks</button>
                                </div>

                                <div className="flex items-center justify-between p-8 bg-white/60 border border-white/80 rounded-[2rem] shadow-sm">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-success-50 rounded-2xl flex items-center justify-center text-success-700 shadow-inner">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-xl font-bold text-gray-900 tracking-tight mb-1">Trust Profile</p>
                                            <p className="text-sm font-medium text-gray-500 italic">Excellent standing • 98% Score</p>
                                        </div>
                                    </div>
                                    <div className="w-32 h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-50 shadow-inner">
                                        <div className="w-[98%] h-full bg-success-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.3)]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <MobileNav />
        </div>
    );
}
