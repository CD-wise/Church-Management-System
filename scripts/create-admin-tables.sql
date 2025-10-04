-- Create header_slides table for managing header slider images
CREATE TABLE IF NOT EXISTS header_slides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  image_url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ministry_cards table for managing ministry information
CREATE TABLE IF NOT EXISTS ministry_cards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  storage_path TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create website_settings table for overall site control
CREATE TABLE IF NOT EXISTS website_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT,
  setting_type VARCHAR(50) DEFAULT 'text',
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO website_settings (setting_key, setting_value, setting_type, description) VALUES
('site_title', 'Our Church', 'text', 'Main site title'),
('site_description', 'Welcome to our church community', 'text', 'Site description'),
('contact_email', 'info@church.com', 'email', 'Main contact email'),
('contact_phone', '+1 (555) 123-4567', 'text', 'Main contact phone'),
('address', '123 Church St, City, State 12345', 'text', 'Church address')
ON CONFLICT (setting_key) DO NOTHING;

-- Enable RLS (Row Level Security)
ALTER TABLE header_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access
CREATE POLICY "Admins can manage header slides" ON header_slides
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view active header slides" ON header_slides
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage ministry cards" ON ministry_cards
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view active ministry cards" ON ministry_cards
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage website settings" ON website_settings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view website settings" ON website_settings
  FOR SELECT USING (true);
