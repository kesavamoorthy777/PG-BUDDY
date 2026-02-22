import Image from "next/image";
import Link from "next/link";

interface PropertyCardProps {
    id: string;
    name: string;
    location: string;
    city: string;
    price: number;
    rating: number;
    reviewCount: number;
    gender: "male" | "female" | "any";
    amenities: string[];
    imageUrl: string;
    isVerified?: boolean;
    isFeatured?: boolean;
}

export default function PropertyCard({
    id,
    name,
    location,
    city,
    price,
    rating,
    reviewCount,
    gender,
    amenities,
    imageUrl,
    isVerified = false,
    isFeatured = false,
}: PropertyCardProps) {
    const genderLabel = {
        male: { text: "Boys", color: "bg-primary-50 text-primary-700" },
        female: { text: "Girls", color: "bg-pink-50 text-pink-700" },
        any: { text: "Unisex", color: "bg-purple-50 text-purple-700" },
    };

    return (
        <Link href={`/property/${id}`} className="card-premium group block overflow-hidden">
            {/* Image Container */}
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent"></div>
                <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black/20 to-transparent"></div>

                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {isFeatured && (
                        <span className="glass-card text-[10px] font-black px-3 py-1.5 rounded-lg border-white/20 text-amber-500 uppercase tracking-widest shadow-xl">
                            Premier
                        </span>
                    )}
                    {isVerified && (
                        <span className="glass-card text-[10px] font-black px-3 py-1.5 rounded-lg border-white/20 text-success-500 uppercase tracking-widest shadow-xl">
                            Verified
                        </span>
                    )}
                </div>

                {/* Gender Tag */}
                <span className={`absolute top-4 right-4 text-[10px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-widest shadow-xl backdrop-blur-md ${genderLabel[gender].color} border-white/10`}>
                    {genderLabel[gender].text}
                </span>

                {/* Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mb-1">{location}, {city}</p>
                    <h3 className="text-white text-xl font-black mb-4 truncate tracking-tight uppercase group-hover:text-primary-300 transition-colors">
                        {name}
                    </h3>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/10 px-2.5 py-1.5 rounded-xl text-white">
                            <svg className="w-3.5 h-3.5 text-success-500 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-xs font-black">{rating.toFixed(1)}</span>
                            <span className="text-[10px] font-bold text-white/50">({reviewCount})</span>
                        </div>
                        <div className="text-right">
                            <p className="text-primary-400 text-[10px] font-bold uppercase tracking-widest leading-none mb-1">Starting</p>
                            <p className="text-white text-2xl font-black leading-none">₹{price.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hidden Content (Reveals on hover or mobile) */}
            <div className="bg-white p-6 border-t border-gray-50 flex items-center justify-between gap-4">
                <div className="flex -space-x-1.5">
                    {amenities.slice(0, 3).map((amenity, idx) => (
                        <div key={idx} className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-gray-400 group-hover:text-primary-600 transition-colors shadow-sm" title={amenity}>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    ))}
                    {amenities.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-primary-50 border-2 border-white flex items-center justify-center text-primary-600 text-[10px] font-black">
                            +{amenities.length - 3}
                        </div>
                    )}
                </div>
                <button className="text-[10px] font-black text-primary-600 uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    View Details
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </Link>
    );
}
