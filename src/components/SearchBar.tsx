"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const popularCities = [
    "Bangalore",
    "Delhi",
    "Mumbai",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Noida",
];

export default function SearchBar() {
    const [city, setCity] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const router = useRouter();

    const filteredCities = popularCities.filter((c) =>
        c.toLowerCase().includes(city.toLowerCase())
    );

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim()) {
            router.push(`/search?city=${encodeURIComponent(city.trim())}`);
        }
    };

    const selectCity = (selectedCity: string) => {
        setCity(selectedCity);
        setShowSuggestions(false);
    };

    return (
        <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto">
            <div className="flex items-center glass rounded-full overflow-hidden border-2 border-transparent focus-within:border-primary-400/50 transition-all duration-500 shadow-premium-lg bg-white/90">
                {/* Location Icon */}
                <div className="pl-6">
                    <svg
                        className="w-6 h-6 text-primary-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                    </svg>
                </div>

                {/* Input */}
                <input
                    type="text"
                    value={city}
                    onChange={(e) => {
                        setCity(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    placeholder="Search your next destination..."
                    className="flex-1 px-4 py-6 text-gray-900 text-lg placeholder:text-gray-400 focus:outline-none font-bold tracking-tight lowercase"
                />

                {/* Search Button */}
                <button
                    type="submit"
                    className="btn btn-primary m-2.5 px-10 py-4 text-xs font-black uppercase tracking-widest rounded-full shadow-xl shadow-primary-500/20"
                >
                    <svg
                        className="w-5 h-5 sm:mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                    <span className="hidden sm:inline">Discovery</span>
                </button>
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && filteredCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-4 glass rounded-[2rem] shadow-premium-lg overflow-hidden z-[100] animate-slide-down">
                    <div className="p-4">
                        <p className="text-[10px] font-black text-gray-400 px-4 py-3 uppercase tracking-[0.2em]">
                            Global Destinations
                        </p>
                        <div className="grid grid-cols-1 gap-1">
                            {filteredCities.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => selectCity(c)}
                                    className="w-full text-left px-5 py-4 hover:bg-primary-50/50 rounded-2xl transition-all flex items-center gap-4 group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-600 transition-colors shadow-inner">
                                        <svg
                                            className="w-5 h-5 text-primary-600 group-hover:text-white transition-colors"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.5}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                        </svg>
                                    </div>
                                    <span className="text-gray-900 font-bold uppercase text-xs tracking-widest group-hover:translate-x-1 transition-transform">{c}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
}
