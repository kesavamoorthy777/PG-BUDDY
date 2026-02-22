import React from 'react';

interface AuraLogoProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'white' | 'primary' | 'dark';
}

const AuraLogo = ({ className = "", size = 'md', variant = 'primary' }: AuraLogoProps) => {
    const sizeClasses = {
        sm: "w-8 h-8 rounded-xl",
        md: "w-12 h-12 rounded-2xl",
        lg: "w-16 h-16 rounded-[1.5rem]",
        xl: "w-20 h-20 rounded-[2rem]"
    };

    const variantClasses = {
        primary: "bg-primary-600 shadow-2xl shadow-primary-500/30",
        white: "bg-white shadow-premium border border-gray-100",
        dark: "bg-gray-900 shadow-2xl shadow-black/20"
    };

    const iconColors = {
        primary: "text-white",
        white: "text-primary-600",
        dark: "text-white"
    };

    return (
        <div className={`${sizeClasses[size]} ${variantClasses[variant]} flex items-center justify-center transition-all duration-500 group-hover:rotate-6 ${className}`}>
            <svg
                className={`${size === 'sm' ? 'w-5 h-5' : size === 'md' ? 'w-7 h-7' : 'w-10 h-10'} ${iconColors[variant]}`}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 2L4 6V11C4 16.03 7.41 20.72 12 22C16.59 20.72 20 16.03 20 11V6L12 2Z"
                    fill="currentColor"
                />
                <path
                    d="M12 17L7.5 14.5L8.5 9.5L12 11.5L15.5 9.5L16.5 14.5L12 17Z"
                    fill="white"
                    fillOpacity="0.3"
                />
            </svg>
        </div>
    );
};

export default AuraLogo;
