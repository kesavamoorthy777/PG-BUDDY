"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const searchResults = [
    {
        id: "1",
        name: "Sunrise PG for Gents",
        location: "5th Block, Koramangala",
        price: 9500,
        bedsLeft: 2,
        rating: 4.5,
        isVerified: true,
        photosVerified: true,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
        amenities: ["wifi", "food", "ac", "parking"],
    },
    {
        id: "2",
        name: "Sunrise PG for Gents",
        location: "5th Block, Koramangala",
        price: 9500,
        bedsLeft: 2,
        rating: 4.5,
        isVerified: true,
        photosVerified: true,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
        amenities: ["wifi", "food", "parking"],
    },
    {
        id: "3",
        name: "Sunrise PG for Gents",
        location: "5th Block, Koramangala",
        price: 9500,
        bedsLeft: 2,
        rating: 4.5,
        isVerified: true,
        photosVerified: true,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
        amenities: ["wifi", "ac"],
    },
];

const amenityIcons: { [key: string]: JSX.Element } = {
    wifi: (
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
    ),
    food: (
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    ),
    ac: (
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    ),
    parking: (
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16V8h5a3 3 0 110 6H8m0 0v2" />
        </svg>
    ),
};

export default function MobileSearchPage() {
    const [sortBy, setSortBy] = useState("Best match");

    return (
        <div className="min-h-screen bg-[#f0f2f5]">
            <div className="max-w-lg mx-auto bg-white min-h-screen pb-24">
                {/* Search Header */}
                <div className="p-4 flex items-center gap-3 border-b border-gray-100">
                    <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            defaultValue="Koramangala"
                            className="flex-1 bg-transparent text-sm text-gray-900 focus:outline-none"
                        />
                    </div>
                    <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                    </button>
                </div>

                {/* Sort & Filter Bar */}
                <div className="p-4 flex items-center justify-between border-b border-gray-100">
                    <button className="flex items-center gap-2 text-sm text-gray-700">
                        Sort by: <span className="font-medium">{sortBy}</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>
                </div>

                {/* Results List */}
                <div className="divide-y divide-gray-100">
                    {searchResults.map((result) => (
                        <Link
                            href={`/property/${result.id}`}
                            key={result.id}
                            className="block p-4 hover:bg-gray-50 transition-colors"
                        >
                            <div className="flex gap-4">
                                {/* Image */}
                                <div className="relative w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                                    <Image
                                        src={result.image}
                                        alt={result.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-gray-900">{result.name}</h3>
                                    <p className="text-sm text-gray-500">{result.location}</p>

                                    <p className="mt-2 text-lg font-semibold text-blue-600">
                                        ₹{result.price.toLocaleString()}/mo
                                    </p>
                                    <p className="text-sm text-gray-500">{result.bedsLeft} beds left</p>

                                    <div className="mt-2 flex items-center gap-3">
                                        {/* Verified Badge */}
                                        {result.isVerified && (
                                            <span className="badge badge-verified text-[10px]">Verified PG</span>
                                        )}
                                        {/* Rating */}
                                        <span className="flex items-center gap-1 text-sm">
                                            {result.rating}
                                            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        </span>
                                    </div>

                                    {/* Photos Verified & Amenities */}
                                    <div className="mt-2 flex items-center gap-4">
                                        {result.photosVerified && (
                                            <span className="text-xs text-gray-500">Photos verified</span>
                                        )}
                                        <div className="flex items-center gap-2">
                                            {result.amenities.map((amenity) => (
                                                <span key={amenity}>{amenityIcons[amenity]}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Floating Map View Button */}
                <button className="fab">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Map View
                </button>
            </div>
        </div>
    );
}
