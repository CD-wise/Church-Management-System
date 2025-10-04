-- Create tables for About and Ministries content management

-- About pages content table
CREATE TABLE IF NOT EXISTS about_pages (
  id SERIAL PRIMARY KEY,
  page_slug VARCHAR(50) NOT NULL UNIQUE, -- beliefs, history, leadership, mission, etc.
  title VARCHAR(255) NOT NULL,
  hero_title VARCHAR(255),
  hero_subtitle TEXT,
  hero_image_url TEXT,
  content JSONB, -- Store structured content as JSON
  meta_description TEXT,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- About page sections (for flexible content blocks)
CREATE TABLE IF NOT EXISTS about_page_sections (
  id SERIAL PRIMARY KEY,
  page_id INTEGER REFERENCES about_pages(id) ON DELETE CASCADE,
  section_type VARCHAR(50) NOT NULL, -- hero, content, gallery, leadership, etc.
  title VARCHAR(255),
  content TEXT,
  image_url TEXT,
  section_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ministries content table
CREATE TABLE IF NOT EXISTS ministry_pages (
  id SERIAL PRIMARY KEY,
  ministry_slug VARCHAR(50) NOT NULL UNIQUE, -- children, youth, women, men, etc.
  title VARCHAR(255) NOT NULL,
  hero_title VARCHAR(255),
  hero_subtitle TEXT,
  hero_image_url TEXT,
  mission_statement TEXT,
  description TEXT,
  leader_name VARCHAR(255),
  leader_position VARCHAR(255),
  leader_image_url TEXT,
  leader_bio TEXT,
  contact_info JSONB, -- Store contact details as JSON
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Ministry programs table
CREATE TABLE IF NOT EXISTS ministry_programs (
  id SERIAL PRIMARY KEY,
  ministry_id INTEGER REFERENCES ministry_pages(id) ON DELETE CASCADE,
  program_name VARCHAR(255) NOT NULL,
  description TEXT,
  schedule_time VARCHAR(255),
  location VARCHAR(255),
  program_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ministry activities/events table
CREATE TABLE IF NOT EXISTS ministry_activities (
  id SERIAL PRIMARY KEY,
  ministry_id INTEGER REFERENCES ministry_pages(id) ON DELETE CASCADE,
  activity_name VARCHAR(255) NOT NULL,
  description TEXT,
  image_url TEXT,
  activity_date DATE,
  activity_order INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ministry leadership team table
CREATE TABLE IF NOT EXISTS ministry_leadership (
  id SERIAL PRIMARY KEY,
  ministry_id INTEGER REFERENCES ministry_pages(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  bio TEXT,
  image_url TEXT,
  contact_email VARCHAR(255),
  leadership_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE about_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_leadership ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for admin access
CREATE POLICY "Admins can manage about pages" ON about_pages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view published about pages" ON about_pages
  FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can manage about page sections" ON about_page_sections
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view visible about page sections" ON about_page_sections
  FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can manage ministry pages" ON ministry_pages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view published ministry pages" ON ministry_pages
  FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can manage ministry programs" ON ministry_programs
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view active ministry programs" ON ministry_programs
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage ministry activities" ON ministry_activities
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view ministry activities" ON ministry_activities
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage ministry leadership" ON ministry_leadership
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view active ministry leadership" ON ministry_leadership
  FOR SELECT USING (is_active = true);

-- Create indexes for better performance
CREATE INDEX idx_about_pages_slug ON about_pages(page_slug);
CREATE INDEX idx_about_page_sections_page_id ON about_page_sections(page_id);
CREATE INDEX idx_ministry_pages_slug ON ministry_pages(ministry_slug);
CREATE INDEX idx_ministry_programs_ministry_id ON ministry_programs(ministry_id);
CREATE INDEX idx_ministry_activities_ministry_id ON ministry_activities(ministry_id);
CREATE INDEX idx_ministry_leadership_ministry_id ON ministry_leadership(ministry_id);
