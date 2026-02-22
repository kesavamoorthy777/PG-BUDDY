"use client";

const features = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        title: "Intelligent Search",
        description: "Zero-effort discovery with advanced locality and budget filters.",
        gradient: "from-blue-400 to-primary-600"
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Verified Stays",
        description: "Every property undergoes a 50-point quality and security background check.",
        gradient: "from-emerald-400 to-success-600"
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: "Location Mapping",
        description: "Visualize proximity to your college or workplace with our map integration.",
        gradient: "from-purple-400 to-indigo-600"
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
        ),
        title: "Curated Reviews",
        description: "Authentic feedback from our community of premium residents.",
        gradient: "from-amber-400 to-orange-600"
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Direct Connect",
        description: "Connect instantly with owners. Zero brokerage, 100% transparency.",
        gradient: "from-cyan-400 to-blue-600"
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        title: "Digital Concierge",
        description: "Seamlessly manage your stay and amenities from any device.",
        gradient: "from-rose-400 to-pink-600"
    },
];

export default function Features() {
    return (
        <section className="py-32 px-6 lg:px-8 border-y border-gray-100/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-32 animate-fade-in">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-[10px] font-black uppercase tracking-[0.3em] mb-10 border border-primary-100/50">
                        Our Core Benefits
                    </span>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 italic uppercase">
                        The <span className="text-gradient">Aura standard.</span>
                    </h2>
                    <p className="text-xl text-gray-500 font-medium opacity-80 max-w-4xl mx-auto italic leading-relaxed">
                        We&apos;ve designed the easiest way to find a place that feels like home, tailored specifically for students and professionals.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`group p-12 glass border-white/60 hover:bg-white/50 transition-all duration-700 hover:-translate-y-3 rounded-[4rem] shadow-premium hover:shadow-premium-lg animate-slide-up`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center mb-10 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 bg-gradient-to-br ${feature.gradient} text-white`}>
                                {feature.icon}
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight uppercase italic group-hover:text-primary-600 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-lg text-gray-500 leading-relaxed font-medium opacity-70 italic group-hover:opacity-90 transition-opacity">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
