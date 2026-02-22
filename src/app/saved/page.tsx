"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

interface Property {
    id: string;
    name: string;
    location: string;
    price: number;
    images: string[];
    is_verified: boolean;
}

export default function SavedPropertiesPage() {
    const [savedProperties, setSavedProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSavedProperties();
    }, []);

    async function fetchSavedProperties() {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from('saved_properties')
                .select(`
                    property_id,
                    properties (*)
                `)
                .eq('user_id', user.id);

            if (error) throw error;

            if (data) {
                const props = data.map((item: any) => item.properties);
                setSavedProperties(props);
            }
        } catch (error) {
            console.error("Error fetching saved properties:", error);
        } finally {
            setLoading(false);
        }
    }

    async function removeSaved(propertyId: string) {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('saved_properties')
                .delete()
                .eq('user_id', user.id)
                .eq('property_id', propertyId);

            if (error) throw error;
            setSavedProperties(prev => prev.filter(p => p.id !== propertyId));
        } catch (error) {
            console.error("Error removing saved property:", error);
        }
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 pb-48 lg:pb-32 mt-16 md:mt-0">
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
                    <div>
                        <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Curated Selection</p>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">My Saved Stays</h1>
                        <p className="text-lg text-gray-500 font-medium opacity-80">Premium accommodations you&apos;ve shortlisted.</p>
                    </div>
                    <Link href="/search" className="btn glass px-10 py-4 rounded-2xl font-bold border-white/60 shadow-premium hover:scale-105 transition-all">
                        Discover More
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-96 card-premium animate-pulse bg-white/40"></div>)}
                    </div>
                ) : savedProperties.length === 0 ? (
                    <div className="glass p-24 text-center rounded-[3rem] border-white/50 shadow-premium-lg max-w-3xl mx-auto animate-fade-in">
                        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                            <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-black mb-4 tracking-tight">Your wishlist is empty</h2>
                        <p className="text-lg text-gray-500 font-medium opacity-80 mb-12">Capture your favorites and start your journey with Aura.</p>
                        <Link href="/search" className="btn btn-primary px-12 py-5 rounded-[1.5rem] text-xl font-bold shadow-2xl shadow-primary-500/20">
                            Start Exploring
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
                        {savedProperties.map((pg) => (
                            <div key={pg.id} className="card-premium group overflow-hidden border-white/60">
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <Image
                                        src={pg.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'}
                                        alt={pg.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-60"></div>

                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            removeSaved(pg.id);
                                        }}
                                        className="absolute top-6 right-6 w-12 h-12 glass rounded-2xl flex items-center justify-center text-red-500 hover:scale-110 active:scale-95 transition-all shadow-2xl border border-white/40 group/btn"
                                    >
                                        <svg className="w-6 h-6 fill-current transition-transform group-hover/btn:scale-110" viewBox="0 0 24 24">
                                            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>

                                    {pg.is_verified && (
                                        <span className="absolute top-6 left-6 glass px-3 py-1.5 rounded-lg border-white/50 text-[10px] font-black text-primary-700 uppercase tracking-widest shadow-xl">
                                            Trusted
                                        </span>
                                    )}

                                    <div className="absolute bottom-6 left-6 right-6">
                                        <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mb-1">{pg.location}</p>
                                        <Link href={`/property/${pg.id}`}>
                                            <h3 className="text-white text-xl font-bold truncate tracking-tight hover:text-primary-300 transition-colors uppercase">{pg.name}</h3>
                                        </Link>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Rent from</p>
                                            <p className="text-3xl font-black text-gray-900 leading-none">₹{pg.price?.toLocaleString()}<span className="text-xs text-gray-400 font-bold ml-1">/mo</span></p>
                                        </div>
                                        <Link href={`/property/${pg.id}`} className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
            <MobileNav />
        </div>
    );
}
