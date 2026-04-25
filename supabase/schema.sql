-- Supabase Schema for Ali Hassan Portfolio
-- Run this in your Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILE TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL DEFAULT 'Ali Hassan',
    title TEXT NOT NULL DEFAULT 'Full Stack Developer',
    bio TEXT,
    profile_image TEXT,
    email TEXT,
    phone TEXT,
    social_links JSONB DEFAULT '{"github":"","linkedin":"","twitter":""}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default profile
INSERT INTO profile (name, title, bio, email, phone)
VALUES (
    'Ali Hassan',
    'Full Stack Developer',
    'Passionate developer with 5+ years of experience building modern web applications. I specialize in React, Node.js, and cloud technologies.',
    'ali@example.com',
    '+1 (555) 123-4567'
)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- PROJECTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT,
    live_url TEXT,
    github_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample projects
INSERT INTO projects (title, description, image, live_url, github_url) VALUES
('E-Commerce Platform', 'A full-featured online shopping platform with real-time inventory, payment processing, and admin dashboard.', 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop', 'https://example.com', 'https://github.com'),
('SaaS Analytics Dashboard', 'Real-time analytics dashboard with data visualization, user management, and automated reporting tools.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop', 'https://example.com', 'https://github.com'),
('Mobile Banking App', 'Secure mobile banking application with biometric authentication, transactions, and budget tracking.', 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop', 'https://example.com', 'https://github.com')
ON CONFLICT DO NOTHING;

-- ============================================
-- SERVICES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'code',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample services
INSERT INTO services (title, description, icon) VALUES
('Web Development', 'Building responsive, high-performance websites and web applications using modern frameworks.', 'code'),
('UI/UX Design', 'Creating intuitive and visually stunning user interfaces that deliver exceptional user experiences.', 'palette'),
('Mobile Apps', 'Developing cross-platform mobile applications with React Native and Flutter.', 'smartphone'),
('Cloud Solutions', 'Deploying scalable cloud infrastructure on AWS, GCP, and Azure.', 'globe'),
('Database Design', 'Designing efficient database schemas and optimizing queries.', 'database'),
('API Development', 'Building RESTful and GraphQL APIs with proper documentation.', 'layers')
ON CONFLICT DO NOTHING;

-- ============================================
-- TESTIMONIALS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    feedback TEXT NOT NULL,
    image TEXT,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample testimonials
INSERT INTO testimonials (name, feedback, image, rating) VALUES
('Sarah Johnson', 'Ali delivered an exceptional website that exceeded our expectations. His attention to detail and technical expertise made the entire process smooth and efficient.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', 5),
('Michael Chen', 'Working with Ali was a game-changer for our startup. He built a scalable platform that helped us grow our user base by 300% in just six months.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', 5),
('Emily Davis', 'The best developer I have worked with. Ali understood our vision perfectly and delivered a product that our customers love. Highly recommended!', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', 5)
ON CONFLICT DO NOTHING;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read" ON profile FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON services FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON testimonials FOR SELECT USING (true);

-- Allow authenticated users to modify (admin only in practice)
CREATE POLICY "Allow authenticated modify" ON profile FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated modify" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated modify" ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated modify" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================
-- STORAGE BUCKET
-- ============================================
-- Create bucket for images (run in Supabase Dashboard or use supabase CLI)
-- Note: The bucket 'portfolio-images' should be created via Supabase Dashboard
-- with public access enabled for the 'portfolio-images' bucket.

-- ============================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profile_updated_at BEFORE UPDATE ON profile
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

