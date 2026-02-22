"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AuraLogo from "@/components/AuraLogo";

export default function OwnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const menuItems = [
        { label: "Dashboard", href: "/owner/dashboard", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
        { label: "Properties", href: "/owner/properties", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
        { label: "Bookings", href: "/owner/bookings", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
        { label: "Analytics", href: "/owner/analytics", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
        { label: "Business Profile", href: "/owner/profile", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
    ];

    // If onboarding, we might want a simpler layout without sidebar
    const isOnboarding = pathname.includes("/onboarding");

    if (isOnboarding) {
        return <div className="min-h-screen bg-gray-50">{children}</div>;
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-gray-100 flex flex-col sticky top-0 h-screen">
                <div className="p-8 pb-12">
                    <Link href="/" className="flex items-center gap-4 group">
                        <AuraLogo size="md" />
                        <div className="flex flex-col">
                            <span className="font-brand font-black text-xl text-gray-900 tracking-tighter leading-none">PG BUDDY</span>
                            <span className="font-ui text-[9px] font-bold text-primary-600 uppercase tracking-[0.4em] mt-1">Owner Hub</span>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold text-sm tracking-tight ${pathname === item.href
                                    ? "bg-primary-50 text-primary-600 shadow-sm shadow-primary-500/5"
                                    : "text-gray-400 hover:text-gray-600 hover:bg-gray-50/50"
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-8">
                    <div className="p-6 rounded-3xl bg-gray-900 text-white relative overflow-hidden group">
                        <div className="relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-widest text-primary-400 mb-2">Support</p>
                            <p className="text-sm font-bold leading-relaxed italic opacity-90">Need help managing your properties?</p>
                            <button className="mt-4 text-[10px] uppercase font-black tracking-widest bg-white text-gray-900 py-2 px-4 rounded-lg">Contact Us</button>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary-500/10 rounded-full group-hover:scale-150 transition-transform"></div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-12 sticky top-0 z-50">
                    <h2 className="text-xl font-black text-gray-900 uppercase italic tracking-tight">
                        {menuItems.find(item => item.href === pathname)?.label || "Aura Hub"}
                    </h2>

                    <div className="flex items-center gap-6">
                        <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                        </button>
                        <div className="flex items-center gap-4 pl-4 border-l border-gray-100">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-black text-gray-900 leading-none mb-1 uppercase">Aura Estates</p>
                                <p className="text-[10px] font-bold text-success-600 uppercase tracking-widest">Verified Partner</p>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center font-black text-primary-600 shadow-inner">AE</div>
                        </div>
                    </div>
                </header>

                <div className="p-12">
                    {children}
                </div>
            </main>
        </div>
    );
}
