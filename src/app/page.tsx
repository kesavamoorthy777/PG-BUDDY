"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import CityGrid from "@/components/CityGrid";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { SAMPLE_PG_DATA } from "@/lib/data";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredPGs, setFeaturedPGs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    function fetchProperties() {
      setLoading(true);
      // Take first 3 for the home page showcase
      setFeaturedPGs(SAMPLE_PG_DATA.slice(0, 3));
      setLoading(false);
    }

    fetchProperties();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pb-24 lg:pb-0">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 text-center lg:text-left">
              <span className="inline-flex items-center px-4 py-2 rounded-full glass border border-white/40 text-primary-600 text-[10px] font-black uppercase tracking-[0.25em] mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
                Premium PGs Available
              </span>
              <h1 className="mb-8 tracking-tighter leading-[1] text-6xl md:text-8xl font-black italic uppercase">
                <span className="aurora-mix inline-block">Expertly Curated <br /> Stays for You.</span>
              </h1>
              <p className="text-lg text-gray-500 mb-12 font-medium opacity-90 max-w-xl mx-auto lg:mx-0 leading-relaxed italic">
                Find the perfect room that fits your lifestyle. Verified, high-quality accommodations for students and young professionals.
              </p>

              <div className="max-w-2xl mx-auto lg:mx-0">
                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-stretch gap-3 p-2.5 rounded-3xl bg-white/80 backdrop-blur-xl border border-gray-100 shadow-premium-lg">
                  <div className="flex-1 flex items-center gap-4 px-6 py-4 sm:py-0">
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Enter locality or city..."
                      className="flex-1 bg-transparent text-sm text-gray-900 placeholder-gray-400 font-black tracking-tight focus:outline-none"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary py-4 px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20">
                    Find My PG
                  </button>
                </form>

                <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-2xl border-2 border-white bg-gray-100 overflow-hidden shadow-sm">
                          <img src={`https://i.pravatar.cc/100?u=aura${i}`} alt="User" />
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">12k+ Verified Users</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 relative hidden lg:block animate-fade-in">
              <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium border-8 border-white/60">
                <Image
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&h=1200&fit=crop"
                  alt="Modern Living"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-110"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10 p-10 glass rounded-[2rem] border-white/40 border shadow-premium max-w-[280px]">
                  <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-4 block">Quality Check</span>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-2 uppercase">Verified Stay</h3>
                  <p className="text-xs font-bold text-gray-500 italic">Every room is hand-picked and audited for your comfort and safety.</p>
                </div>
              </div>
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-200/20 blur-[120px] rounded-full -z-10"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-pink-200/20 blur-[120px] rounded-full -z-10"></div>
            </div>
          </div>
        </section>

        <div className="py-24 border-y border-gray-100/30">
          <CityGrid />
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-primary-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Recommended for You</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic uppercase">Top-Rated <span className="text-gradient">PGs.</span></h2>
              <p className="text-lg text-gray-500 font-medium italic">Handpicked stays that offer the best amenities and community experience.</p>
            </div>
            <Link href="/search" className="btn glass px-10 py-5 font-black text-[10px] uppercase tracking-widest rounded-2xl border-white/60 shadow-premium group">
              Explore All Localities
              <svg className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="card-premium h-[520px] animate-pulse bg-gray-50 flex flex-col p-8 gap-6">
                  <div className="flex-1 bg-gray-100/50 rounded-[2rem]"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-full"></div>
                </div>
              ))
            ) : (
              featuredPGs.map((pg) => (
                <PropertyCard
                  key={pg.id}
                  id={pg.id}
                  name={pg.name}
                  location={pg.location}
                  city={pg.city || "Bangalore"}
                  price={pg.price}
                  rating={pg.rating || 4.5}
                  reviewCount={pg.review_count || 128}
                  gender={pg.gender || "any"}
                  amenities={pg.amenities || ["Wifi", "AC", "Security"]}
                  imageUrl={pg.images?.[0] || 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop'}
                  isVerified={pg.is_verified}
                  isFeatured={true}
                />
              ))
            )}
          </div>
        </section>

        <section className="glass border-y border-white/20 py-32 overflow-hidden relative">
          <Features />
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-40">
          <div className="glass-card p-16 lg:p-32 relative overflow-hidden text-center border-white/80 shadow-premium-lg rounded-[4rem]">
            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-block px-5 py-2 rounded-full bg-primary-50 text-primary-600 text-[10px] font-black uppercase tracking-[0.3em] mb-10">Nationwide Availability</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 italic uppercase leading-none">Secure Your <span className="text-gradient">Ideal Home.</span></h2>
              <p className="text-xl text-gray-500 font-medium mb-16 leading-relaxed italic">Experience the easiest way to find and book verified PG accommodations across India.</p>
              <Link href="/search" className="btn btn-primary py-6 px-16 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-primary-500/40 hover:scale-105 active:scale-100 transition-all">Start Searching Now</Link>
            </div>

            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-200/10 blur-[150px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-200/10 blur-[150px] rounded-full"></div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
