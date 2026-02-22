"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import AuraLogo from "./AuraLogo";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Reset visibility and scroll state on route change
  useEffect(() => {
    setIsVisible(true);
    setIsScrolled(window.scrollY > 20);
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Update Scrolled State (Aesthetic)
      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Update Visibility State (Hide/Show)
      // Only hide if we've scrolled past a reasonable threshold (100px)
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current) {
          // Scrolling Down -> Hide
          setIsVisible(false);
        } else {
          // Scrolling Up -> Show
          setIsVisible(true);
        }
      } else {
        // Near top -> Always Show
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    // Use passive listener for better performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial check in case page is already scrolled on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${isScrolled ? "pt-2 md:pt-4" : "pt-4 md:pt-8"
        }`}>
        <div className={`transition-all duration-500 rounded-2xl md:rounded-[2.5rem] px-6 md:px-12 flex items-center justify-between border shadow-premium ${isScrolled
          ? "glass h-16 md:h-20 border-white/40"
          : "bg-transparent h-20 md:h-24 border-transparent shadow-none"
          }`}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <AuraLogo size="md" />
            <div className="flex flex-col">
              <span className={`font-brand font-black tracking-tighter leading-none transition-all duration-500 ${isScrolled ? "text-lg md:text-xl text-gray-900" : "text-xl md:text-2xl text-gray-900"
                }`}>PG BUDDY</span>
              <span className="font-ui text-[10px] font-black text-primary-600 tracking-[0.4em] uppercase opacity-80">Premium Living</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            {[
              { name: "Discovery", href: "/search" },
              { name: "My Wishlist", href: "/saved" },
              { name: "Reservations", href: "/bookings" },
              { name: "Owner Hub", href: "/owner" },
              { name: "About", href: "/about" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary-600 relative group py-2 ${pathname === item.href ? "text-primary-600" : "text-gray-500"
                  }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100 ${pathname === item.href ? "scale-x-100" : ""
                  }`}></span>
              </Link>
            ))}
          </nav>

          {/* Auth Area */}
          <div className="flex items-center gap-4">
            <Link
              href="/profile"
              className="w-10 h-10 md:w-12 md:h-12 rounded-2xl border-2 border-white bg-gray-100 overflow-hidden shadow-sm hover:border-primary-200 hover:scale-105 transition-all duration-500"
            >
              <img src="https://i.pravatar.cc/100?u=aura" alt="Profile" className="w-full h-full object-cover" />
            </Link>
            <Link
              href="/auth"
              className={`hidden sm:inline-flex btn btn-primary rounded-xl md:rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-500 ${isScrolled ? "py-2.5 px-6" : "py-3.5 px-8"
                }`}
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
