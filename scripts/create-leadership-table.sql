-- Create leadership table for managing church leadership
CREATE TABLE IF NOT EXISTS leadership (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('senior', 'elders', 'deacons', 'ministry')),
    bio TEXT,
    experience VARCHAR(200),
    specialization VARCHAR(200),
    background VARCHAR(200),
    ministry VARCHAR(100),
    description TEXT,
    image_url TEXT,
    storage_path TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leadership_category ON leadership(category);
CREATE INDEX IF NOT EXISTS idx_leadership_active ON leadership(is_active);
CREATE INDEX IF NOT EXISTS idx_leadership_order ON leadership(order_index);

-- Enable Row Level Security
ALTER TABLE leadership ENABLE ROW LEVEL SECURITY;

-- Create policies for leadership table
CREATE POLICY "Anyone can view active leadership" ON leadership FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can view all leadership" ON leadership FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can insert leadership" ON leadership FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can update leadership" ON leadership FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can delete leadership" ON leadership FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

-- Create trigger for updated_at
CREATE TRIGGER update_leadership_updated_at BEFORE UPDATE ON leadership FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
