"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import AuraLogo from "@/components/AuraLogo";

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="pt-32 pb-24">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-32">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <div className="flex-1 animate-fade-in">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-[10px] font-black uppercase tracking-[0.3em] mb-10 border border-primary-100/50">
                                The PG Buddy Mission
                            </span>
                            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 italic uppercase leading-[0.9]">
                                Your Home, <br />
                                <span className="text-gradient">Simplified.</span>
                            </h1>
                            <p className="text-xl text-gray-500 font-medium opacity-80 max-w-2xl italic leading-relaxed mb-12">
                                PG Buddy is India's premier digital platform dedicated to solving the housing struggle for students and young professionals. We bridge the gap between high-quality accommodations and those who seek them.
                            </p>
                            <div className="flex gap-6">
                                <Link href="/search" className="btn btn-primary px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20">
                                    Find Your PG
                                </Link>
                                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary-600 shadow-premium">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 relative aspect-square w-full max-w-xl group">
                            <div className="absolute inset-0 bg-primary-600 rounded-[4rem] rotate-6 scale-95 opacity-10 group-hover:rotate-12 transition-transform duration-700"></div>
                            <div className="relative h-full w-full rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src="https://images.unsplash.com/photo-1522771739844-649fb49b2d88?w=800&h=800&fit=crop"
                                    alt="Modern PG Bedroom"
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* The Solution Section */}
                <section className="glass border-y border-white/20 py-32 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600 rounded-full blur-[120px]"></div>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-24 items-center">
                            <div className="order-2 lg:order-1 relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                                <Image
                                    src="https://images.unsplash.com/photo-1555854817-5b2337a85116?w=800&h=1000&fit=crop"
                                    alt="Students in a Common Room"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                                <div className="absolute bottom-10 left-10">
                                    <p className="text-primary-400 font-black text-xs uppercase tracking-widest mb-2">Verified Stays</p>
                                    <p className="text-white text-3xl font-black tracking-tight">Aura Standard</p>
                                </div>
                            </div>

                            <div className="order-1 lg:order-2">
                                <span className="text-primary-400 font-black text-[10px] uppercase tracking-[0.4em] mb-8 block">Our Focus</span>
                                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-10 italic uppercase">
                                    Just Better <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Living.</span>
                                </h2>
                                <div className="space-y-8">
                                    <p className="text-xl text-gray-400 font-medium leading-relaxed italic">
                                        "We believe every student deserves a safe, clean, and inspiring space to call home."
                                    </p>
                                    <p className="text-gray-500 leading-relaxed font-medium">
                                        Our platform removes the stress of PG hunting by providing real photos, transparent pricing, and direct owner contact. No more middlemen, just pure clarity.
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-8 mt-16">
                                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Global Reach</p>
                                        </div>
                                        <p className="text-white text-4xl font-black mb-1 tracking-tighter">500+</p>
                                        <p className="text-xs text-primary-400 font-bold uppercase tracking-widest">Verified PGs</p>
                                    </div>
                                    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Community</p>
                                        </div>
                                        <p className="text-white text-4xl font-black mb-1 tracking-tighter">10k+</p>
                                        <p className="text-xs text-purple-400 font-bold uppercase tracking-widest">Happy Residents</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <MobileNav />
        </div>
    );
}
