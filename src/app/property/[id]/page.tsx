"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

interface Property {
    id: string;
    name: string;
    location: string;
    price: number;
    deposit: number;
    rating: number;
    reviews: number;
    is_verified: boolean;
    images: string[];
    amenities: string[];
    description: string;
    available_from?: string;
}

const amenityIcons: { [key: string]: React.ReactNode } = {
    WiFi: (
        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
    ),
    Food: (
        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    ),
    AC: (
        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    ),
    Gym: (
        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    ),
};

export default function PropertyDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [property, setProperty] = useState<Property | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [isSaved, setIsSaved] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchProperty();
            checkIsSaved();
        }
    }, [params.id]);

    async function fetchProperty() {
        try {
            const { data, error } = await supabase
                .from('properties')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) throw error;
            setProperty(data);
        } catch (error) {
            console.error("Error fetching property:", error);
        } finally {
            setLoading(false);
        }
    }

    async function checkIsSaved() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data } = await supabase
            .from('saved_properties')
            .select('*')
            .eq('user_id', user.id)
            .eq('property_id', params.id)
            .single();

        if (data) setIsSaved(true);
    }

    async function handleSave() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push('/auth');
            return;
        }

        if (isSaved) {
            await supabase
                .from('saved_properties')
                .delete()
                .eq('user_id', user.id)
                .eq('property_id', params.id);
            setIsSaved(false);
        } else {
            await supabase
                .from('saved_properties')
                .insert([{ user_id: user.id, property_id: params.id }]);
            setIsSaved(true);
        }
    }

    async function handleBook() {
        setBookingLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push('/auth');
            setBookingLoading(false);
            return;
        }

        try {
            const { error } = await supabase
                .from('bookings')
                .insert([
                    {
                        user_id: user.id,
                        property_id: params.id,
                        status: 'pending'
                    }
                ]);

            if (error) throw error;
            alert("Booking request sent successfully!");
        } catch (error: any) {
            alert(error.message || "Failed to book");
        } finally {
            setBookingLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center font-black text-primary-600 animate-pulse text-2xl">
                AURA LOADING...
            </div>
        );
    }

    if (!property) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4">Oops!</h1>
                    <p className="text-lg mb-8">This property doesn&apos;t seem to exist.</p>
                    <Link href="/search" className="btn btn-primary px-8 py-3 rounded-xl">Explore Available Stays</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 pb-48 lg:pb-32 mt-16 md:mt-0">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    {/* Left Column: Media & Details */}
                    <div className="flex-1 space-y-16">
                        {/* Image Gallery */}
                        <div className="space-y-6">
                            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden aspect-[16/10] shadow-premium-lg border-2 border-white/60">
                                <Image
                                    src={property.images?.[activeImage] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop'}
                                    alt={property.name}
                                    fill
                                    className="object-cover transition-all duration-1000"
                                    priority
                                />
                                <div className="absolute top-8 right-8 flex gap-3">
                                    <button
                                        onClick={handleSave}
                                        className="w-14 h-14 glass rounded-2xl flex items-center justify-center shadow-2xl border border-white/40 hover:scale-110 transition-all group"
                                    >
                                        <svg className={`w-6 h-6 transition-colors ${isSaved ? 'text-red-500 fill-current' : 'text-gray-900'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="absolute bottom-8 left-8">
                                    <span className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-primary-700 border-white/50">
                                        Verified Property
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                {property.images?.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-4 transition-all duration-300 ${activeImage === idx ? "border-primary-600 scale-105 shadow-xl" : "border-white/40 opacity-40 hover:opacity-100"
                                            }`}
                                    >
                                        <Image src={img} alt="" fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Title Section */}
                        <div className="space-y-8">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                                <div>
                                    <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Aura Exclusive Stay</p>
                                    <h1 className="mb-2 tracking-tight">{property.name}</h1>
                                    <p className="text-xl text-gray-500 font-medium flex items-center gap-2">
                                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                                        {property.location}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4 glass h-fit px-6 py-4 rounded-2xl border-white/50 shadow-sm">
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Rating</p>
                                        <p className="text-2xl font-black text-gray-900">{property.rating || 4.5}</p>
                                    </div>
                                    <div className="w-px h-10 bg-gray-200"></div>
                                    <div className="flex items-center gap-1 text-yellow-500">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="glass h-px w-full"></div>

                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold tracking-tight">The Space</h3>
                                <p className="text-lg text-gray-600 font-medium leading-[1.8] opacity-90 max-w-4xl">
                                    {property.description || "Experience the perfect blend of comfort and style in this premium PG. Designed for students and young professionals who value a peaceful yet connected lifestyle. Every detail has been crafted to provide an Aura of premium living."}
                                </p>
                            </div>

                            <div className="space-y-10">
                                <h3 className="text-2xl font-bold tracking-tight">Premium Features</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                                    {(property.amenities || ["WiFi", "Food", "AC", "Gym"]).map((amenity) => (
                                        <div key={amenity} className="flex flex-col p-6 glass border-white/30 rounded-3xl group hover:border-primary-300 transition-all duration-300 shadow-sm">
                                            <div className="w-12 h-12 rounded-[1rem] bg-primary-100/50 flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform shadow-inner">
                                                {amenityIcons[amenity] || (
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                                )}
                                            </div>
                                            <span className="text-sm font-bold text-gray-900 tracking-tight">{amenity}</span>
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Included</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Booking Card */}
                    <aside className="w-full lg:w-96 xl:w-[420px]">
                        <div className="sticky top-40 glass p-10 rounded-[3rem] border-white/40 shadow-premium-lg">
                            <div className="mb-10">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Pricing Breakdown</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black tracking-tighter text-gray-900">₹{property.price.toLocaleString()}</span>
                                    <span className="text-gray-500 font-bold text-lg">/mo</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-10">
                                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Security Deposit</span>
                                    <span className="text-lg font-black text-gray-900">₹{property.deposit?.toLocaleString() || "10,000"}</span>
                                </div>
                                <div className="flex justify-between items-center py-4 border-b border-gray-100">
                                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Notice Period</span>
                                    <span className="text-sm font-black text-gray-900">1 Full Month</span>
                                </div>
                                <div className="flex justify-between items-center py-4">
                                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Maintenance</span>
                                    <span className="text-sm font-black text-success-700">All Inclusive</span>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4">
                                <button
                                    onClick={handleBook}
                                    disabled={bookingLoading}
                                    className="w-full btn btn-primary py-5 rounded-[1.5rem] text-xl font-bold shadow-2xl shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                                >
                                    {bookingLoading ? "Securing Your Stay..." : "Reserve Now"}
                                </button>
                                <div className="grid grid-cols-2 gap-4">
                                    <a href="tel:+919876543210" className="btn btn-secondary py-4 rounded-xl font-bold text-xs uppercase tracking-widest border border-gray-200 shadow-sm">Call Owner</a>
                                    <a href="https://wa.me/919876543210" target="_blank" className="btn btn-secondary py-4 rounded-xl font-bold text-xs uppercase tracking-widest bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100 shadow-sm">WhatsApp</a>
                                </div>
                            </div>

                            <div className="mt-12 p-8 glass-card border-none rounded-[2rem] text-center shadow-inner">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] mb-4">Your Trust, Our Priority</p>
                                <div className="flex items-center justify-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
                                        <span className="text-white font-black text-xs">P</span>
                                    </div>
                                    <span className="font-black text-base text-gray-900 tracking-tight">Buddy Verified Stay</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />

            {/* Mobile Booking Bar */}
            <div className="fixed bottom-0 left-0 right-0 glass border-t border-white/60 p-6 lg:hidden z-[110] animate-slide-up pb-10">
                <div className="flex items-center justify-between gap-8">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Rent</p>
                        <p className="text-3xl font-black text-gray-900 leading-none">₹{property.price.toLocaleString()}</p>
                    </div>
                    <button
                        onClick={handleBook}
                        className="flex-1 btn btn-primary py-4 rounded-2xl text-lg font-bold shadow-2xl shadow-primary-500/20"
                    >
                        Reserve Room
                    </button>
                </div>
            </div>

            <div className="hidden md:block">
                <MobileNav />
            </div>
        </div>
    );
}
