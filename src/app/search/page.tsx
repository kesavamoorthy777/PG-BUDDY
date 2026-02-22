"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import PropertyCard from "@/components/PropertyCard";
import Footer from "@/components/Footer";
import { SAMPLE_PG_DATA } from "@/lib/data";

function SearchContent() {
    // ... rest of state and effects ...
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get('q') || '';
    const initialCity = searchParams.get('city') || '';

    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [selectedCity, setSelectedCity] = useState(initialCity);
    const [verifiedOnly, setVerifiedOnly] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 20000]);
    const [properties, setProperties] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        function fetchProperties() {
            setLoading(true);
            setTimeout(() => { // Simulate network
                let filtered = SAMPLE_PG_DATA;

                if (selectedCity) {
                    filtered = filtered.filter(p => p.city.toLowerCase() === selectedCity.toLowerCase());
                }

                if (verifiedOnly) {
                    filtered = filtered.filter(p => p.is_verified);
                }

                if (searchQuery) {
                    const lowQuery = searchQuery.toLowerCase();
                    filtered = filtered.filter(p =>
                        p.name.toLowerCase().includes(lowQuery) ||
                        p.location.toLowerCase().includes(lowQuery)
                    );
                }

                filtered = filtered.filter(p => p.price <= priceRange[1]);

                setProperties(filtered);
                setLoading(false);
            }, 500);
        }

        fetchProperties();
    }, [selectedCity, verifiedOnly, searchQuery, priceRange]);

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 pb-48 lg:pb-24 mt-8">
                {/* Search Header Section */}
                <div className="mb-16">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                        <div className="max-w-2xl">
                            <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Location Search</p>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase italic leading-none">
                                <span className="aurora-mix">{loading ? 'Finding Rooms...' : `${properties.length} Results.`}</span>
                            </h1>
                            <p className="text-lg text-gray-500 font-medium italic">
                                {selectedCity ? `Exploring verified accommodations in ${selectedCity}.` : 'Handpicked properties across India\'s top cities.'}
                            </p>
                        </div>

                        {/* Mobile Filter Toggle */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="w-full btn glass px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-gray-900 border-white/60 shadow-premium"
                            >
                                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                </svg>
                                <span className="font-black text-xs uppercase tracking-widest">{showFilters ? "Hide Control" : "Filter Selection"}</span>
                            </button>
                        </div>
                    </div>

                    <div className="h-px w-full glass bg-white/20"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Filters Sidebar */}
                    <aside className={`w-full lg:w-96 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'} animate-slide-up`}>
                        <div className="glass h-fit p-10 sticky top-32 rounded-[3.5rem] border-white/60 shadow-premium-lg">
                            <div className="flex items-center justify-between mb-12">
                                <h2 className="text-xl font-black tracking-tighter uppercase italic">Refine</h2>
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedCity(''); setPriceRange([0, 20000]); setVerifiedOnly(false) }}
                                    className="text-[10px] font-black text-primary-600 uppercase tracking-[0.2em] hover:underline decoration-primary-200"
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="space-y-12">
                                {/* Search Input */}
                                <div>
                                    <label className="text-[12px] font-black text-gray-900 uppercase tracking-[0.3em] block mb-4 ml-4">Locality</label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Try 'Indiranagar'..."
                                            className="w-full bg-white/60 border border-white rounded-[1.5rem] pl-14 pr-6 py-5 text-sm font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-gray-400"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div>
                                    <div className="flex justify-between items-center mb-6 ml-4 mr-2">
                                        <label className="text-[12px] font-black text-gray-900 uppercase tracking-[0.3em]">Budget</label>
                                        <span className="text-[10px] font-black text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg border border-primary-100 italic">₹{priceRange[1].toLocaleString()}</span>
                                    </div>
                                    <div className="px-2">
                                        <input
                                            type="range"
                                            min="0"
                                            max="20000"
                                            step="1000"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                            className="w-full accent-primary-600 h-1 bg-gray-100 rounded-full appearance-none cursor-pointer"
                                        />
                                        <div className="flex justify-between mt-4 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                            <span>Min</span>
                                            <span>Max</span>
                                        </div>
                                    </div>
                                </div>

                                {/* City Selection */}
                                <div>
                                    <label className="text-[12px] font-black text-gray-900 uppercase tracking-[0.3em] block mb-6 ml-4">Top Cities</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['Bangalore', 'Delhi', 'Mumbai', 'Pune'].map(city => (
                                            <button
                                                key={city}
                                                onClick={() => setSelectedCity(selectedCity === city ? '' : city)}
                                                className={`px-5 py-4 rounded-2xl text-[10px] font-black transition-all border-2 uppercase tracking-widest ${selectedCity.toLowerCase() === city.toLowerCase()
                                                    ? 'bg-primary-600 text-white border-primary-600 shadow-xl shadow-primary-500/30'
                                                    : 'bg-white/50 border-white text-gray-900 hover:border-primary-200'
                                                    }`}
                                            >
                                                {city}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Verified Toggle */}
                                <div className="pt-10 border-t border-gray-100">
                                    <label className="flex items-center justify-between cursor-pointer group px-4">
                                        <span className="text-[12px] font-black text-gray-900 uppercase tracking-[0.25em] group-hover:text-primary-600 transition-colors">Quality Verified</span>
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only"
                                                checked={verifiedOnly}
                                                onChange={() => setVerifiedOnly(!verifiedOnly)}
                                            />
                                            <div className={`w-12 h-6 rounded-full transition-all duration-500 ${verifiedOnly ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
                                            <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-all duration-500 shadow-sm ${verifiedOnly ? 'translate-x-6' : ''}`}></div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Results Grid */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-16 px-4">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse"></div>
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-[0.4em]">Live Verified Stays</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Sort By</span>
                                <select className="bg-white/60 border-2 border-white rounded-xl px-4 py-2 text-[10px] font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-500/10 cursor-pointer shadow-premium uppercase tracking-widest">
                                    <option>Top Rated</option>
                                    <option>Recency</option>
                                    <option>Ascending</option>
                                    <option>Descending</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="card-premium h-[520px] animate-pulse bg-gray-50 flex flex-col p-8 gap-6">
                                        <div className="flex-1 bg-gray-100 rounded-[2.5rem]"></div>
                                        <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                                        <div className="h-4 bg-gray-100 rounded-full w-full"></div>
                                    </div>
                                ))}
                            </div>
                        ) : properties.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-fade-in">
                                {properties.map(pg => (
                                    <PropertyCard
                                        key={pg.id}
                                        id={pg.id}
                                        name={pg.name}
                                        location={pg.location}
                                        city={pg.city || "Bangalore"}
                                        price={pg.price}
                                        rating={pg.rating || 4.5}
                                        reviewCount={pg.review_count || 96}
                                        gender={pg.gender || "any"}
                                        amenities={pg.amenities || ["Wifi", "AC", "Laundry"]}
                                        imageUrl={pg.images?.[0] || 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop'}
                                        isVerified={pg.is_verified}
                                        isFeatured={true}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="glass p-24 lg:p-40 text-center rounded-[4rem] border-white/60 shadow-premium-lg animate-fade-in mt-12 bg-white/40">
                                <div className="w-24 h-24 bg-primary-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
                                    <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-black tracking-tighter mb-6 uppercase italic">No Rooms Found</h3>
                                <p className="text-lg text-gray-500 font-medium opacity-80 mb-12 max-w-sm mx-auto italic">We couldn&apos;t find any PGs matching your current search filters. Try widening your budget or area.</p>
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedCity(''); setPriceRange([0, 20000]); setVerifiedOnly(false) }}
                                    className="btn btn-primary px-16 py-5 rounded-[2.5rem] text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-primary-500/30"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )
                        }
                    </div>
                </div>
            </main>

            <Footer />
            <MobileNav />
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-black text-primary-600 animate-pulse text-2xl uppercase tracking-[0.6em] italic">Aura Scanning...</div>}>
            <SearchContent />
        </Suspense>
    );
}
