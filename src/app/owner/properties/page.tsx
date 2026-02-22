"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function OwnerPropertiesPage() {
    const properties = [
        {
            id: "pg-001",
            name: "Aura Premiere Suites",
            location: "Indiranagar, Bangalore",
            price: 18500,
            status: "Active",
            views: 1240,
            saves: 84,
            image: "https://images.unsplash.com/photo-1522771739844-649fb49b2d88?w=800&h=600&fit=crop"
        },
        {
            id: "pg-002",
            name: "Skyline Luxury PG",
            location: "Powai, Mumbai",
            price: 22000,
            status: "Under Review",
            views: 450,
            saves: 12,
            image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop"
        },
        {
            id: "pg-003",
            name: "Urban Nest",
            location: "Hauz Khas, Delhi",
            price: 15500,
            status: "Active",
            views: 2100,
            saves: 156,
            image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"
        }
    ];

    return (
        <div className="space-y-12 animate-fade-in">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                <div>
                    <p className="text-primary-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Portfolio Management</p>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight italic uppercase mb-2">My <span className="text-gradient">Listings.</span></h1>
                    <p className="text-gray-500 font-medium italic">Manage and optimize your property visibility across the Aura network.</p>
                </div>
                <Link href="/owner/properties/new" className="btn btn-primary px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 transition-all hover:scale-105">
                    + Add New Property
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {properties.map((pg) => (
                    <div key={pg.id} className="glass p-8 rounded-[3rem] border-white/40 shadow-premium group hover:shadow-premium-lg transition-all duration-500 flex flex-col lg:flex-row gap-10 items-center">
                        {/* Image Wrap */}
                        <div className="w-full lg:w-72 h-48 relative rounded-3xl overflow-hidden shadow-inner border-2 border-white/60">
                            <Image src={pg.image} alt={pg.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-4 left-4">
                                <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest shadow-xl border border-white/40 ${pg.status === 'Active' ? 'bg-success-500 text-white' : 'bg-amber-500 text-white'
                                    }`}>
                                    {pg.status}
                                </span>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-none mb-1 uppercase italic">{pg.name}</h3>
                                    <p className="text-sm font-bold text-gray-400 italic">{pg.location}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Monthly Rent</p>
                                    <p className="text-2xl font-black text-gray-900">₹{pg.price.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-gray-100">
                                <div>
                                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Total Views</p>
                                    <p className="text-lg font-black text-gray-900 leading-none">{pg.views}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Aura Saves</p>
                                    <p className="text-lg font-black text-gray-900 leading-none">{pg.saves}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Enquiries</p>
                                    <p className="text-lg font-black text-gray-900 leading-none">{Math.floor(pg.views * 0.05)}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Conversion</p>
                                    <p className="text-lg font-black text-success-600 leading-none">4.2%</p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex lg:flex-col gap-3 w-full lg:w-auto">
                            <Link href={`/owner/properties/${pg.id}/edit`} className="flex-1 lg:w-40 text-center py-4 bg-gray-50 hover:bg-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-600 transition-all">Edit Details</Link>
                            <Link href={`/property/${pg.id}`} target="_blank" className="flex-1 lg:w-40 text-center py-4 bg-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-primary-600 shadow-sm transition-all hover:border-primary-100">Live Preview</Link>
                            <button className="flex-1 lg:w-40 text-center py-4 border border-red-50 hover:bg-red-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-red-500 transition-all">Deactivate</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Add Card */}
            <div className="p-12 border-4 border-dashed border-gray-100 rounded-[3rem] text-center group hover:border-primary-100 transition-all cursor-pointer">
                <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform bg-primary-50/50">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                </div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic mb-2">Expansion Opportunity</h3>
                <p className="text-gray-400 font-medium italic mb-8">We have high demand in Indiranagar. List another property today.</p>
                <Link href="/owner/properties/new" className="inline-block px-12 py-5 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-all">Launch Listing</Link>
            </div>
        </div>
    );
}
