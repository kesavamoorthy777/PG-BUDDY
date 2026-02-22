export interface Property {
    id: string;
    name: string;
    location: string;
    city: string;
    price: number;
    rating: number;
    review_count: number;
    gender: 'male' | 'female' | 'any';
    amenities: string[];
    images: string[];
    is_verified: boolean;
    description: string;
    occupancy: ('single' | 'double' | 'triple')[];
    nearby: string[];
}

export const SAMPLE_PG_DATA: Property[] = [
    {
        id: 'pg-001',
        name: 'Aura Premiere Suites',
        location: 'Indiranagar, 12th Main',
        city: 'Bangalore',
        price: 18500,
        rating: 4.9,
        review_count: 128,
        gender: 'any',
        amenities: ['High-speed WiFi', 'AC', 'Power Backup', 'Daily Cleaning', 'Chef-made Meals', 'Gym'],
        images: [
            'https://images.unsplash.com/photo-1522771739844-649fb49b2d88?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop'
        ],
        is_verified: true,
        description: 'Ultra-modern living in the heart of Indiranagar. Features luxury bedding and premium lounge access.',
        occupancy: ['single', 'double'],
        nearby: ['Metro Station', '100ft Road', 'CMH Hospital']
    },
    {
        id: 'pg-002',
        name: 'The Scholar House',
        location: 'Koramangala 4th Block',
        city: 'Bangalore',
        price: 12500,
        rating: 4.7,
        review_count: 85,
        gender: 'male',
        amenities: ['Library', 'High-speed WiFi', 'Laundry', 'Parking', '24/7 Security'],
        images: [
            'https://images.unsplash.com/photo-1555854817-5b2337a85116?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop'
        ],
        is_verified: true,
        description: 'Perfect for students and interns. Quiet study zones and proximity to major tech parks.',
        occupancy: ['double', 'triple'],
        nearby: ['Sony World Signal', 'St. Johns College', 'Forum Mall']
    },
    {
        id: 'pg-003',
        name: 'Skyline Luxury Living',
        location: 'Hauz Khas Village',
        city: 'Delhi',
        price: 22000,
        rating: 4.8,
        review_count: 92,
        gender: 'female',
        amenities: ['Biometric Access', 'AC', 'Modular Kitchen', 'Terrace Garden', 'Yoga Studio'],
        images: [
            'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1554995207-c18c20360a59?w=800&h=600&fit=crop'
        ],
        is_verified: true,
        description: 'An exclusive retreat for women professionals. Features 5-layer security and artisan cafe.',
        occupancy: ['single'],
        nearby: ['Metro Station', 'HKV Park', 'IIT Delhi']
    },
    {
        id: 'pg-004',
        name: 'Vista Heights',
        location: 'Powai, Hiranandani',
        city: 'Mumbai',
        price: 25000,
        rating: 4.6,
        review_count: 110,
        gender: 'any',
        amenities: ['Pool', 'WiFi', 'Gaming Zone', 'In-house Laundry', 'AC'],
        images: [
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1520277739336-7bf67edfa768?w=800&h=600&fit=crop'
        ],
        is_verified: true,
        description: 'Elite housing with a view. Located in the tech hub of Mumbai with direct access to fine dining.',
        occupancy: ['single', 'double'],
        nearby: ['Powai Lake', 'IIT Bombay', 'L&T Infotech']
    },
    {
        id: 'pg-005',
        name: 'Urban Nest',
        location: 'Viman Nagar',
        city: 'Pune',
        price: 9500,
        rating: 4.5,
        review_count: 74,
        gender: 'any',
        amenities: ['Budget Friendly', 'WiFi', 'Meals', 'Common TV Lounge', 'Parking'],
        images: [
            'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop'
        ],
        is_verified: true,
        description: 'Value for money without compromising quality. vibrant community of IT professionals.',
        occupancy: ['triple'],
        nearby: ['Pune Airport', 'Phoenix Mall', 'Symbiosis College']
    }
];
