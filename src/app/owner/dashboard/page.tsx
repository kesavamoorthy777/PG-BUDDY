"use client";

import React from 'react';

export default function OwnerDashboard() {
    const stats = [
        { label: "Total Views", value: "8,432", change: "+12.5%", color: "text-primary-600", bg: "bg-primary-50" },
        { label: "Aura Saves", value: "248", change: "+8.2%", color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Active Bookings", value: "14", change: "+4", color: "text-success-600", bg: "bg-success-50" },
        { label: "Rev Dashboard", value: "₹4.2L", change: "+18%", color: "text-gray-900", bg: "bg-gray-100" },
    ];

    return (
        <div className="space-y-12 animate-fade-in">
            {/* Welcome Banner */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight italic uppercase mb-2">Good Morning, <br /> <span className="text-gradient">Aura Estates.</span></h1>
                    <p className="text-gray-500 font-medium italic">Your properties are performing 15% better than last month.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn glass px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-white/60 shadow-sm transition-all hover:scale-105">View Live Site</button>
                    <button className="btn btn-primary px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 transition-all hover:scale-105">+ New Listing</button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, i) => (
                    <div key={i} className="glass p-8 rounded-[2.5rem] border-white/30 shadow-premium relative overflow-hidden group hover:scale-[1.02] transition-all">
                        <div className="relative z-10">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-4">{stat.label}</p>
                            <div className="flex items-baseline gap-3">
                                <span className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
                                <span className="text-[10px] font-bold text-success-600 bg-success-50 px-2 py-0.5 rounded-full">{stat.change}</span>
                            </div>
                        </div>
                        <div className={`absolute -right-4 -bottom-4 w-24 h-24 ${stat.bg} rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700`}></div>
                    </div>
                ))}
            </div>

            {/* Main Grid: Conversion Chart & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Performance Chart Placeholder */}
                <div className="lg:col-span-2 glass p-10 rounded-[3rem] border-white/40 shadow-premium-lg flex flex-col min-h-[400px]">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic leading-none mb-1">Portfolio Performance</h3>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Views vs Conversions</p>
                        </div>
                        <select className="bg-gray-50 border-none text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl focus:ring-0">
                            <option>Last 30 Days</option>
                            <option>Last 6 Months</option>
                        </select>
                    </div>
                    <div className="flex-1 flex items-end justify-between gap-2 px-4 pb-4">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60, 75, 100].map((h, i) => (
                            <div key={i} className="flex-1 group relative">
                                <div
                                    className="bg-primary-500/10 hover:bg-primary-500 rounded-t-xl transition-all duration-500 cursor-pointer"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                    <span className="bg-gray-900 text-white text-[10px] font-bold py-1 px-2 rounded-lg whitespace-nowrap">₹{h}k</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-12 gap-2 mt-6 px-4">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                            <span key={m} className="col-span-1 text-[8px] font-black text-gray-300 uppercase tracking-tighter text-center">{m}</span>
                        ))}
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="glass p-10 rounded-[3rem] border-white/40 shadow-premium-lg">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic leading-none mb-10">Live Feed</h3>
                    <div className="space-y-10">
                        {[
                            { type: 'Booking', msg: 'New reservation request for Aura Suites', time: '2m', icon: '💎' },
                            { type: 'Save', msg: 'Student saved Skyline Luxury PG', time: '14m', icon: '❤️' },
                            { type: 'Review', msg: 'Aayush gave 5 stars to Scholar House', time: '1h', icon: '⭐' },
                            { type: 'Inquiry', msg: 'New WhatsApp enquiry for Urban Nest', time: '3h', icon: '💬' },
                        ].map((act, i) => (
                            <div key={i} className="flex gap-6 group">
                                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">{act.icon}</div>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{act.type}</span>
                                        <span className="text-[10px] font-bold text-gray-300 uppercase">{act.time} ago</span>
                                    </div>
                                    <p className="text-sm font-bold text-gray-900 tracking-tight leading-tight truncate">{act.msg}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-12 py-4 rounded-2xl border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-all">View All Activity</button>
                </div>
            </div>
        </div>
    );
}
