"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

interface Booking {
    id: string;
    status: string;
    created_at: string;
    property_id: string;
    properties: {
        name: string;
        location: string;
        price: number;
        images: string[];
    };
}

export default function BookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    async function fetchBookings() {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from('bookings')
                .select(`
                    id,
                    status,
                    created_at,
                    property_id,
                    properties (name, location, price, images)
                `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) setBookings(data as any);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        } finally {
            setLoading(false);
        }
    }

    const getStatusStyles = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'confirmed': return 'bg-success-50 text-success-700 border-success-100';
            case 'cancelled': return 'bg-red-50 text-red-700 border-red-100';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 pb-48 lg:pb-32 mt-16 md:mt-0">
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
                    <div>
                        <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Your Journey</p>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">My Bookings</h1>
                        <p className="text-lg text-gray-500 font-medium opacity-80">Manage and track your stay reservations.</p>
                    </div>
                    <div className="glass px-10 py-6 rounded-[2rem] border-white/50 flex gap-10 shadow-premium">
                        <div className="text-center">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Active</p>
                            <p className="text-3xl font-black text-gray-900">{bookings.filter(b => b.status === 'confirmed').length}</p>
                        </div>
                        <div className="w-px h-12 bg-gray-200 my-auto"></div>
                        <div className="text-center">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total</p>
                            <p className="text-3xl font-black text-primary-600">{bookings.length}</p>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-12">
                        {[1, 2].map(i => <div key={i} className="h-64 card-premium animate-pulse bg-white/40"></div>)}
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="glass p-24 text-center rounded-[3rem] border-white/50 shadow-premium-lg max-w-3xl mx-auto animate-fade-in">
                        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                            <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 00-2 2z" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-black mb-4 tracking-tight">No reservations yet</h2>
                        <p className="text-lg text-gray-500 font-medium opacity-80 mb-12">Your premier living experience is waiting to be discovered.</p>
                        <Link href="/search" className="btn btn-primary px-12 py-5 rounded-[1.5rem] text-xl font-bold shadow-2xl shadow-primary-500/20">
                            Find Premium Stays
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-12 animate-fade-in">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="card-premium overflow-hidden group border-white/60">
                                <div className="flex flex-col lg:flex-row">
                                    <Link href={`/property/${booking.property_id}`} className="relative lg:w-80 aspect-[4/3] lg:aspect-square overflow-hidden flex-shrink-0">
                                        <Image
                                            src={booking.properties.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'}
                                            alt={booking.properties.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-gray-900/60 to-transparent lg:hidden">
                                            <p className="text-white font-black text-xl tracking-tight">{booking.properties.name}</p>
                                        </div>
                                    </Link>

                                    <div className="flex-1 p-10 flex flex-col justify-between">
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between">
                                                <h3 className="hidden lg:block text-3xl font-black tracking-tight group-hover:text-primary-600 transition-colors uppercase">{booking.properties.name}</h3>
                                                <span className={`text-[10px] font-black px-4 py-2 rounded-xl border uppercase tracking-widest shadow-sm ${getStatusStyles(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                            <p className="text-xl text-gray-500 font-medium flex items-center gap-2">
                                                <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                                                {booking.properties.location}
                                            </p>
                                        </div>

                                        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between p-8 glass border-white/40 rounded-[2rem] gap-6">
                                            <div className="w-full sm:w-auto text-center sm:text-left">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Reservation Date</p>
                                                <p className="text-xl font-bold text-gray-900">{new Date(booking.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                            </div>
                                            <div className="w-full sm:w-auto text-center sm:text-right">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Monthly Cost</p>
                                                <p className="text-3xl font-black text-primary-600">₹{booking.properties.price?.toLocaleString()}<span className="text-sm font-bold text-gray-400 ml-1">/mo</span></p>
                                            </div>
                                        </div>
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
