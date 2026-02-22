"use client";

import Link from "next/link";
import AuraLogo from "./AuraLogo";

const footerLinks = {
    product: [
        { name: "Discovery", href: "/search" },
        { name: "List Property", href: "/owner" },
        { name: "Business Hub", href: "/owner/dashboard" },
        { name: "Ambassador", href: "/pricing" },
    ],
    cities: [
        { name: "Bangalore", href: "/search?city=bangalore" },
        { name: "Delhi", href: "/search?city=delhi" },
        { name: "Mumbai", href: "/search?city=mumbai" },
        { name: "Hyderabad", href: "/search?city=hyderabad" },
        { name: "Chennai", href: "/search?city=chennai" },
        { name: "Pune", href: "/search?city=pune" },
    ],
    company: [
        { name: "Our Vision", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/blog" },
        { name: "Portal Support", href: "/contact" },
    ],
    legal: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Refund Policy", href: "/refund" },
    ],
};

export default function Footer() {
    return (
        <footer className="relative mt-32 border-t border-gray-100 bg-white/50 backdrop-blur-xl">
            {/* Decorative Top Line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent"></div>

            <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
                <div className="grid grid-cols-2 gap-16 md:grid-cols-4 lg:grid-cols-6">
                    {/* Brand Identity */}
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-4 mb-8 group">
                            <AuraLogo size="md" />
                            <div>
                                <h1 className="font-brand text-xl font-black text-gray-900 tracking-tighter leading-none mb-1">PG BUDDY</h1>
                                <p className="font-ui text-[10px] font-black text-primary-600 uppercase tracking-[0.4em]">Home Reimagined</p>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-500 max-w-sm mb-10 font-medium leading-relaxed italic opacity-80">
                            Redefining the standard of student and professional living across the nation through curated, premium experiences.
                        </p>

                        {/* Social Signals */}
                        <div className="flex gap-4">
                            {[
                                {
                                    id: 'X',
                                    href: '#',
                                    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644z" /></svg>,
                                    hoverClass: "hover:bg-black hover:text-white hover:border-black"
                                },
                                {
                                    id: 'IG',
                                    href: '#',
                                    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.28.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.669-.072-4.948-.197-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>,
                                    hoverClass: "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:border-transparent"
                                },
                                {
                                    id: 'LN',
                                    href: '#',
                                    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>,
                                    hoverClass: "hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5]"
                                },
                                {
                                    id: 'FB',
                                    href: '#',
                                    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
                                    hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]"
                                },
                            ].map((social) => (
                                <a key={social.id} href={social.href} className={`w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 transition-all shadow-sm ${social.hoverClass}`}>
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Architectures */}
                    <div className="hidden lg:block"></div> {/* Spacer */}

                    <div>
                        <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.25em] mb-8">Platform</h3>
                        <ul className="space-y-4">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-xs text-gray-500 font-bold hover:text-primary-600 transition-all uppercase tracking-widest opacity-80 hover:opacity-100">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.25em] mb-8">Hubs</h3>
                        <ul className="space-y-4">
                            {footerLinks.cities.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-xs text-gray-500 font-bold hover:text-primary-600 transition-all uppercase tracking-widest opacity-80 hover:opacity-100">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.25em] mb-8">Identity</h3>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-xs text-gray-500 font-bold hover:text-primary-600 transition-all uppercase tracking-widest opacity-80 hover:opacity-100">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Final Credits */}
                <div className="mt-24 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">
                        © {new Date().getFullYear()} PG BUDDY CORP. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse"></div>
                        <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">Status: Always Finding Your Next Home</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
