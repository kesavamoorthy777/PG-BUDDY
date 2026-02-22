"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AuraLogo from '@/components/AuraLogo';

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);

    const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Minimal Header */}
            <header className="p-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-4 group">
                    <AuraLogo size="md" />
                    <div className="flex flex-col">
                        <span className="font-brand font-black text-xl text-gray-900 tracking-tighter leading-none">PG BUDDY</span>
                        <span className="font-ui text-[9px] font-bold text-primary-600 uppercase tracking-[0.4em] mt-1">Owner Onboarding</span>
                    </div>
                </Link>
                <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step {step} of 3</span>
                    <div className="flex gap-1">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${i <= step ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
                        ))}
                    </div>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-xl w-full">
                    {step === 1 && (
                        <div className="animate-fade-in space-y-10">
                            <div className="text-center">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 italic uppercase">Welcome to <span className="text-gradient">Aura.</span></h1>
                                <p className="text-gray-500 font-medium italic">Tell us about your business or individual hosting profile.</p>
                            </div>

                            <div className="glass p-10 rounded-[2.5rem] border-white/60 space-y-6 shadow-premium-lg">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Business Name</label>
                                    <input type="text" placeholder="e.g. Aura Estates Ltd." className="w-full bg-white/50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all font-bold tracking-tight" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Registered Address</label>
                                    <textarea placeholder="Full legal address..." className="w-full bg-white/50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all font-bold tracking-tight h-32"></textarea>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Primary Contact</label>
                                        <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all font-bold tracking-tight" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Registration No (GST)</label>
                                        <input type="text" placeholder="Optional" className="w-full bg-white/50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all font-bold tracking-tight" />
                                    </div>
                                </div>
                                <button onClick={nextStep} className="w-full btn btn-primary py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-xl shadow-primary-500/30">Next: Property Portfolio</button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fade-in space-y-10">
                            <div className="text-center">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 italic uppercase">Your <span className="text-gradient">Portfolio.</span></h1>
                                <p className="text-gray-500 font-medium italic">How many properties are you planning to list with us?</p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { title: "Individual Room", desc: "1-2 listings in a single locality", value: "individual" },
                                    { title: "Boutique PG", desc: "3-5 specialized residences", value: "boutique" },
                                    { title: "Enterprise Hub", desc: "10+ properties nationwide", value: "enterprise" },
                                    { title: "Society Manager", desc: "Managing blocks of flats", value: "society" }
                                ].map((type) => (
                                    <button key={type.value} className="glass p-8 rounded-[2rem] border-white text-left hover:border-primary-400 hover:scale-[1.02] transition-all group">
                                        <h3 className="text-lg font-black text-gray-900 tracking-tight leading-none mb-2 uppercase italic">{type.title}</h3>
                                        <p className="text-[10px] font-bold text-gray-400 italic">{type.desc}</p>
                                    </button>
                                ))}
                            </div>

                            <div className="glass p-10 rounded-[2.5rem] border-white/60 shadow-premium-lg flex flex-col gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Primary City Hub</label>
                                    <select className="w-full bg-white/50 border border-gray-100 p-5 rounded-2xl font-bold tracking-tight focus:outline-none appearance-none cursor-pointer">
                                        <option>Bangalore</option>
                                        <option>Delhi NCR</option>
                                        <option>Mumbai</option>
                                        <option>Pune</option>
                                        <option>Hyderabad</option>
                                    </select>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={prevStep} className="w-24 btn glass py-5 rounded-2xl border-white/60">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                                    </button>
                                    <button onClick={nextStep} className="flex-1 btn btn-primary py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-xl shadow-primary-500/30">Continue to Verification</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-fade-in space-y-10">
                            <div className="text-center">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 italic uppercase">Verification <span className="text-gradient">First.</span></h1>
                                <p className="text-gray-500 font-medium italic">Safety is our absolute priority. Secure your "Verified" badge.</p>
                            </div>

                            <div className="glass p-10 rounded-[2.5rem] border-white/60 space-y-8 shadow-premium-lg">
                                <div className="flex items-center gap-6 p-6 bg-white/40 rounded-3xl border border-gray-50 border-dashed group cursor-pointer hover:bg-white/80 transition-all">
                                    <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 transition-transform group-hover:scale-110">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-gray-900 tracking-tight leading-none mb-1">Identity Proof (Aadhar/Voter ID)</p>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">PDF or JPEG (Max 5MB)</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 p-6 bg-white/40 rounded-3xl border border-gray-50 border-dashed group cursor-pointer hover:bg-white/80 transition-all">
                                    <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 transition-transform group-hover:scale-110">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-gray-900 tracking-tight leading-none mb-1">Property Title / Tax Bill</p>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Proof of ownership</p>
                                    </div>
                                </div>

                                <div className="p-6 bg-primary-600/5 rounded-3xl border border-primary-100">
                                    <div className="flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center text-white mt-1">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-primary-900 tracking-tight leading-none mb-1">Aura Safety Pledge</p>
                                            <p className="text-[10px] font-bold text-primary-700 italic opacity-80 leading-relaxed">I agree to the Aura quality standards, maintaining 24/7 safety and fair pricing for all residents.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button onClick={prevStep} className="w-24 btn glass py-5 rounded-2xl border-white/60">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                                    </button>
                                    <button onClick={() => router.push('/owner/dashboard')} className="flex-1 btn btn-primary py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-xl shadow-primary-500/30">Complete Setup</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <footer className="p-8 text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">PG BUDDY OWNERS © 2026 • THE MARK OF EXCELLENCE</p>
            </footer>
        </div>
    );
}
