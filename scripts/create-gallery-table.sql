-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  category VARCHAR(50) DEFAULT 'general',
  is_featured BOOLEAN DEFAULT false,
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_gallery_images_category ON gallery_images(category);
CREATE INDEX IF NOT EXISTS idx_gallery_images_featured ON gallery_images(is_featured);
CREATE INDEX IF NOT EXISTS idx_gallery_images_created_at ON gallery_images(created_at DESC);

-- Enable Row Level Security
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Gallery images are viewable by everyone" ON gallery_images
  FOR SELECT USING (true);

CREATE POLICY "Only admins can insert gallery images" ON gallery_images
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Only admins can update gallery images" ON gallery_images
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Only admins can delete gallery images" ON gallery_images
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE user_id = auth.uid()
    )
  );

-- Insert some sample data
INSERT INTO gallery_images (title, description, image_url, category, is_featured) VALUES
  ('Sunday Worship Service', 'Our vibrant Sunday worship service', '/images/gallery/galley1.jpg', 'worship', true),
  ('Youth Fellowship', 'Young people gathering for fellowship', '/images/gallery/galley2.jpg', 'youth', true),
  ('Church Event', 'Special church celebration', '/images/gallery/galley3.jpg', 'events', true),
  ('Prayer and Devotion', 'Members in prayer and devotion', '/images/gallery/devotion.jpg', 'worship', true),
  ('Unleashed Conference', 'Annual Unleashed conference', '/images/gallery/unleashed.jpeg', 'events', true),
  ('Vision 2028', 'Vision 2028 launch event', '/images/gallery/vision2028.jpeg', 'events', true);
