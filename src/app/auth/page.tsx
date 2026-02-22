"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import AuraLogo from "@/components/AuraLogo";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                window.location.href = "/";
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        },
                    },
                });
                if (error) throw error;
                alert("Check your email for the confirmation link!");
            }
        } catch (error: any) {
            alert(error.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex selection:bg-primary-100 selection:text-primary-900 font-sans">
            {/* Left Column: The Immersive Aura (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-warm-aura overflow-hidden items-start justify-center p-24 pt-16">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>

                {/* Decorative Elements */}
                <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-white/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-primary-200/20 rounded-full blur-3xl"></div>

                <div className="relative z-10 max-w-lg">
                    <Link href="/" className="inline-flex items-center gap-6 mb-12 group">
                        <AuraLogo size="lg" />
                        <div>
                            <h1 className="font-brand text-3xl font-black text-gray-900 tracking-tighter leading-none mb-1 uppercase">PG BUDDY</h1>
                            <p className="font-ui text-[10px] font-black text-primary-600 uppercase tracking-[0.4em]">Home Reimagined</p>
                        </div>
                    </Link>

                    <h1 className="text-6xl font-black text-gray-900 tracking-tighter italic uppercase leading-[0.95] mb-10">
                        Your Journey <br />
                        <span className="text-gradient">Starts Here.</span>
                    </h1>

                    <div className="space-y-12 pb-20">
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-md flex items-center justify-center text-primary-600 shadow-premium border border-white shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-gray-900 uppercase italic mb-1">Stay Verified</h3>
                                <p className="text-sm text-gray-500 font-medium leading-relaxed italic opacity-80">Access 500+ premium accommodations audited for quality and safety.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-md flex items-center justify-center text-primary-600 shadow-premium border border-white shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-4.514A9.01 9.01 0 0012 3c7.2 0 9 1.8 9 9s-1.8 9-9 9a9 9 0 01-2.812-.448m3.44-4.514L12 11m0 0l-1.5 1.5M12 11l1.5-1.5" /></svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-gray-900 uppercase italic mb-1">Direct Connect</h3>
                                <p className="text-sm text-gray-500 font-medium leading-relaxed italic opacity-80">Connect instantly with owners. Zero brokerage, 100% transparency.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Image Decoration */}
                <div className="absolute bottom-10 left-10 p-8 glass rounded-[2.5rem] border-white/60 border shadow-2xl max-w-[280px] animate-float">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-success-500/10 flex items-center justify-center text-success-600">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        </div>
                        <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Active Finding</span>
                    </div>
                    <p className="text-xs font-bold text-gray-500 italic">54 properties listed in your preferred locality today.</p>
                </div>
            </div>

            {/* Right Column: The Secure Portal */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white/10 backdrop-blur-sm relative overflow-hidden">
                {/* Mobile Header Only */}
                <div className="lg:hidden absolute top-8 left-8 right-8 flex justify-between items-center">
                    <Link href="/" className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-black text-xl shadow-xl">P</Link>
                    <Link href="/" className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Return</Link>
                </div>

                <div className="w-full max-w-[440px] animate-fade-in relative z-10">
                    <div className="mb-12">
                        <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter uppercase italic">
                            {isLogin ? "Secure Entry" : "Join the Hub"}
                        </h2>
                        <p className="text-base text-gray-500 font-medium italic opacity-80">
                            {isLogin ? "Your next home is just one secure entry away." : "Start your seamless property journey with us."}
                        </p>
                    </div>

                    {/* Auth Toggle */}
                    <div className="flex bg-gray-50/80 rounded-[2rem] p-2 mb-10 border border-gray-100 shadow-inner">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 py-4 text-[12px] font-black rounded-[1.5rem] transition-all duration-500 uppercase tracking-[0.25em] ${isLogin
                                ? "bg-white text-primary-600 shadow-premium border border-gray-100"
                                : "text-gray-500 hover:text-gray-900"
                                }`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 py-4 text-[12px] font-black rounded-[1.5rem] transition-all duration-500 uppercase tracking-[0.25em] ${!isLogin
                                ? "bg-white text-primary-600 shadow-premium border border-gray-100"
                                : "text-gray-500 hover:text-gray-900"
                                }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form className="space-y-8" onSubmit={handleAuth}>
                        {!isLogin && (
                            <div className="space-y-3 animate-slide-down">
                                <label className="block text-[12px] font-black text-gray-900 uppercase tracking-widest ml-1">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full bg-white/80 border-2 border-white rounded-[1.5rem] px-8 py-5 text-sm font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:bg-white transition-all placeholder:text-gray-400"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                            </div>
                        )}

                        <div className="space-y-3">
                            <label className="block text-[12px] font-black text-gray-900 uppercase tracking-widest ml-1">Email ID</label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="w-full bg-white/80 border-2 border-white rounded-[1.5rem] px-8 py-5 text-sm font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:bg-white transition-all placeholder:text-gray-400"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-[12px] font-black text-gray-900 uppercase tracking-widest">Password</label>
                                {isLogin && (
                                    <Link href="/recover" className="text-[11px] font-black text-primary-600 hover:text-primary-700 tracking-widest uppercase">
                                        Forgot?
                                    </Link>
                                )}
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-white/80 border-2 border-white rounded-[1.5rem] px-8 py-5 text-sm font-black text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:bg-white transition-all placeholder:text-gray-400"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn btn-primary py-6 rounded-[1.5rem] text-[12px] font-black shadow-2xl shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-all mt-4 uppercase tracking-[0.3em]"
                        >
                            {loading ? "Authenticating..." : isLogin ? "Secure Entry" : "Create My Account"}
                        </button>
                    </form>

                    <div className="relative my-14">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-100"></div>
                        </div>
                        <div className="relative flex justify-center">
                            <span className="px-6 bg-white lg:bg-transparent text-[10px] font-black text-gray-300 uppercase tracking-[0.4em]">One-Tap Entry</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-4 py-5 bg-white border border-gray-100 rounded-[1.5rem] hover:bg-gray-50 hover:shadow-premium transition-all font-black text-[11px] text-gray-600 uppercase tracking-widest">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Google
                        </button>
                        <button className="flex items-center justify-center gap-4 py-5 bg-white border border-gray-100 rounded-[1.5rem] hover:bg-gray-50 hover:shadow-premium transition-all font-black text-[11px] text-gray-600 uppercase tracking-widest">
                            <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            Facebook
                        </button>
                    </div>

                    <div className="mt-16 pt-8 border-t border-gray-100/50 flex items-center justify-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-success-500 animate-pulse"></div>
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Secure Finding</span>
                        </div>
                        <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase italic">
                            By entering, you agree to our{" "}
                            <Link href="/terms" className="text-primary-600 underline decoration-primary-100">Terms</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
