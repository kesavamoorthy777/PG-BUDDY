-- Insert Dummy Data for Properties
insert into public.properties (title, description, price, deposit, location, city, amenities, images, is_verified, rating, beds_available)
values 
(
  'Sunrise PG for Gents',
  'Premium PG accommodation located in the heart of Koramangala. Perfect for professionals looking for a clean, secure and peaceful environment.',
  9500,
  15000,
  'Koramangala 5th Block',
  'Bengaluru',
  ARRAY['WiFi', 'Food', 'Power backup', 'Parking'],
  ARRAY['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop'],
  true,
  4.6,
  2
),
(
  'Cozy Studio for Girls',
  'Spacious and well-ventilated studio apartments for girls. Includes attached washroom and balcony.',
  25000,
  50000,
  'Indiranagar',
  'Bengaluru',
  ARRAY['WiFi', 'AC', 'TV', 'Kitchen'],
  ARRAY['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop'],
  true,
  4.8,
  1
),
(
  'Green Valley PG',
  'Affordable PG with good food and homely atmosphere. Close to tech parks and bus stop.',
  8500,
  10000,
  'Whitefield',
  'Bengaluru',
  ARRAY['WiFi', 'Food'],
  ARRAY['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'],
  false,
  4.2,
  3
),
(
  'Daisy PG for Ladies',
  'Secure and comfortable PG for working women and students. CCTV surveillance and 24/7 security.',
  12000,
  25000,
  'HSR Layout',
  'Bengaluru',
  ARRAY['WiFi', 'AC', 'Laundry'],
  ARRAY['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'],
  true,
  4.5,
  4
);
