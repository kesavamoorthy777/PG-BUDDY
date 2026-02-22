"use client";

import Link from "next/link";
import Image from "next/image";

const cities = [
    {
        name: "Bangalore",
        slug: "bangalore",
        count: 1250,
        image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop",
    },
    {
        name: "Delhi",
        slug: "delhi",
        count: 980,
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
    },
    {
        name: "Mumbai",
        slug: "mumbai",
        count: 870,
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop",
    },
    {
        name: "Hyderabad",
        slug: "hyderabad",
        count: 650,
        image: "https://images.unsplash.com/photo-1572638351566-f8f3e22c3e5e?w=400&h=300&fit=crop",
    },
    {
        name: "Chennai",
        slug: "chennai",
        count: 540,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop",
    },
    {
        name: "Pune",
        slug: "pune",
        count: 720,
        image: "https://images.unsplash.com/photo-1625731226721-b4d51ae70e20?w=400&h=300&fit=crop",
    },
];

export default function CityGrid() {
    return (
        <section className="py-24 px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Top Destinations</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                            Explore Popular Cities
                        </h2>
                        <p className="text-lg text-gray-500 font-medium opacity-80 max-w-2xl">
                            Verified accommodations across India&apos;s premier student and professional hubs.
                        </p>
                    </div>
                    <Link href="/search" className="btn glass px-10 py-4 rounded-2xl font-bold border-white/60 shadow-premium hover:scale-105 transition-all text-sm uppercase tracking-widest">
                        View All Destinations
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {cities.map((city, index) => (
                        <Link
                            key={city.slug}
                            href={`/search?city=${city.slug}`}
                            className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/6] shadow-premium-lg hover:-translate-y-2 transition-all duration-700"
                        >
                            <Image
                                src={city.image}
                                alt={city.name}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />

                            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                                <h3 className="font-black text-2xl mb-1 tracking-tight uppercase">
                                    {city.name}
                                </h3>
                                <p className="text-[10px] font-black tracking-[0.2em] text-white/60 uppercase">
                                    {city.count.toLocaleString()}+ Properties
                                </p>
                            </div>

                            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl glass border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100 rotate-12 group-hover:rotate-0">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
