-- Create activity log table for tracking admin changes
CREATE TABLE IF NOT EXISTS activity_log (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    admin_id UUID REFERENCES admins(user_id) ON DELETE SET NULL,
    admin_email VARCHAR(255),
    action_type VARCHAR(50) NOT NULL, -- 'create', 'update', 'delete'
    entity_type VARCHAR(50) NOT NULL, -- 'leadership', 'ministry_card', 'event', 'gallery', etc.
    entity_id VARCHAR(255),
    entity_name VARCHAR(255),
    changes JSONB, -- Store what changed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_activity_log_admin_id ON activity_log(admin_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_created_at ON activity_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_entity_type ON activity_log(entity_type);
CREATE INDEX IF NOT EXISTS idx_activity_log_action_type ON activity_log(action_type);

-- Enable Row Level Security
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- Create policies for activity log
CREATE POLICY "Admins can view all activity logs" ON activity_log FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can insert activity logs" ON activity_log FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

-- Create a function to automatically log changes
CREATE OR REPLACE FUNCTION log_admin_activity()
RETURNS TRIGGER AS $$
DECLARE
    admin_email_var VARCHAR(255);
BEGIN
    -- Get admin email
    SELECT email INTO admin_email_var
    FROM admins
    WHERE user_id = auth.uid()
    LIMIT 1;

    -- Insert activity log
    IF (TG_OP = 'DELETE') THEN
        INSERT INTO activity_log (admin_id, admin_email, action_type, entity_type, entity_id, entity_name)
        VALUES (auth.uid(), admin_email_var, 'delete', TG_TABLE_NAME, OLD.id::TEXT, 
                COALESCE(OLD.name, OLD.title, 'Unknown'));
        RETURN OLD;
    ELSIF (TG_OP = 'UPDATE') THEN
        INSERT INTO activity_log (admin_id, admin_email, action_type, entity_type, entity_id, entity_name, changes)
        VALUES (auth.uid(), admin_email_var, 'update', TG_TABLE_NAME, NEW.id::TEXT,
                COALESCE(NEW.name, NEW.title, 'Unknown'),
                jsonb_build_object('old', to_jsonb(OLD), 'new', to_jsonb(NEW)));
        RETURN NEW;
    ELSIF (TG_OP = 'INSERT') THEN
        INSERT INTO activity_log (admin_id, admin_email, action_type, entity_type, entity_id, entity_name)
        VALUES (auth.uid(), admin_email_var, 'create', TG_TABLE_NAME, NEW.id::TEXT,
                COALESCE(NEW.name, NEW.title, 'Unknown'));
        RETURN NEW;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add triggers to track changes on important tables
CREATE TRIGGER leadership_activity_log
    AFTER INSERT OR UPDATE OR DELETE ON leadership
    FOR EACH ROW EXECUTE FUNCTION log_admin_activity();

CREATE TRIGGER ministry_cards_activity_log
    AFTER INSERT OR UPDATE OR DELETE ON ministry_cards
    FOR EACH ROW EXECUTE FUNCTION log_admin_activity();

CREATE TRIGGER header_slides_activity_log
    AFTER INSERT OR UPDATE OR DELETE ON header_slides
    FOR EACH ROW EXECUTE FUNCTION log_admin_activity();

CREATE TRIGGER gallery_images_activity_log
    AFTER INSERT OR UPDATE OR DELETE ON gallery_images
    FOR EACH ROW EXECUTE FUNCTION log_admin_activity();
