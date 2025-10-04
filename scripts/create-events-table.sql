-- Create events table for managing upcoming church events
CREATE TABLE IF NOT EXISTS events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time VARCHAR(100),
    end_date DATE,
    location VARCHAR(255),
    image_url TEXT,
    storage_path TEXT,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES admins(user_id) ON DELETE SET NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date DESC);
CREATE INDEX IF NOT EXISTS idx_events_active ON events(is_active);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(is_featured);
CREATE INDEX IF NOT EXISTS idx_events_order ON events(order_index);

-- Enable Row Level Security
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Create policies for events table
CREATE POLICY "Anyone can view active events" ON events FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can view all events" ON events FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can insert events" ON events FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can update events" ON events FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can delete events" ON events FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

-- Create trigger for updated_at
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Add activity log trigger for events
CREATE TRIGGER events_activity_log
    AFTER INSERT OR UPDATE OR DELETE ON events
    FOR EACH ROW EXECUTE FUNCTION log_admin_activity();
