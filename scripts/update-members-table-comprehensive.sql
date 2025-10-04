-- Drop existing members table and recreate with comprehensive fields
-- This will overwrite the current members table structure

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing members table (this will remove all existing data)
DROP TABLE IF EXISTS members CASCADE;

-- Create comprehensive members table with all registration fields
CREATE TABLE members (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    
    -- Personal Information (Required fields)
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender VARCHAR(10) NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    marital_status VARCHAR(20) NOT NULL CHECK (marital_status IN ('single', 'married', 'divorced', 'widowed', 'separated')),
    phone VARCHAR(20) NOT NULL,
    
    -- Contact Information (Optional)
    email VARCHAR(255),
    alternate_phone VARCHAR(20),
    
    -- Address Information (Optional)
    street_address TEXT,
    city VARCHAR(100),
    state_province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    
    -- Family Information (Optional)
    spouse_name VARCHAR(200),
    children_names TEXT, -- JSON array or comma-separated
    next_of_kin VARCHAR(200),
    next_of_kin_relationship VARCHAR(100),
    next_of_kin_phone VARCHAR(20),
    
    -- Emergency Contact (Optional)
    emergency_contact_name VARCHAR(200),
    emergency_contact_relationship VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_address TEXT,
    
    -- Church Information (Optional)
    membership_date DATE,
    baptism_date DATE,
    baptism_location VARCHAR(200),
    confirmation_date DATE,
    previous_church VARCHAR(200),
    previous_pastor VARCHAR(200),
    reason_for_joining TEXT,
    
    -- Ministry Involvement (Optional) - stored as JSON array
    ministry_interests JSONB DEFAULT '[]'::jsonb,
    current_ministries JSONB DEFAULT '[]'::jsonb,
    leadership_experience TEXT,
    volunteer_availability VARCHAR(100),
    
    -- Professional Information (Optional)
    occupation VARCHAR(200),
    employer VARCHAR(200),
    work_address TEXT,
    work_phone VARCHAR(20),
    
    -- Additional Information (Optional)
    special_skills TEXT,
    hobbies_interests TEXT,
    medical_conditions TEXT,
    dietary_restrictions TEXT,
    preferred_communication VARCHAR(50) CHECK (preferred_communication IN ('email', 'phone', 'text', 'mail')),
    
    -- Dedication Information (Optional)
    dedication_date DATE,
    dedication_location VARCHAR(200),
    dedication_pastor VARCHAR(200),
    dedication_witnesses TEXT,
    
    -- System fields
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID,
    updated_by UUID
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_members_email ON members(email);
CREATE INDEX IF NOT EXISTS idx_members_phone ON members(phone);
CREATE INDEX IF NOT EXISTS idx_members_status ON members(status);
CREATE INDEX IF NOT EXISTS idx_members_membership_date ON members(membership_date);
CREATE INDEX IF NOT EXISTS idx_members_last_name ON members(last_name);
CREATE INDEX IF NOT EXISTS idx_members_created_at ON members(created_at);
CREATE INDEX IF NOT EXISTS idx_members_ministry_interests ON members USING GIN (ministry_interests);
CREATE INDEX IF NOT EXISTS idx_members_current_ministries ON members USING GIN (current_ministries);

-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_members_updated_at 
    BEFORE UPDATE ON members 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- Create policies for members table
CREATE POLICY "Admins can view all members" ON members FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can insert members" ON members FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can update members" ON members FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Admins can delete members" ON members FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM admins 
        WHERE user_id = auth.uid()
    )
);

-- Create a view for easy member summary
CREATE OR REPLACE VIEW member_summary AS
SELECT 
    id,
    first_name,
    last_name,
    email,
    phone,
    gender,
    marital_status,
    city,
    state_province,
    membership_date,
    status,
    array_length(
        CASE 
            WHEN ministry_interests IS NOT NULL AND ministry_interests != '[]'::jsonb 
            THEN ARRAY(SELECT jsonb_array_elements_text(ministry_interests))
            ELSE NULL 
        END, 1
    ) as ministry_count,
    created_at
FROM members
ORDER BY last_name, first_name;

-- Grant permissions on the view
GRANT SELECT ON member_summary TO authenticated;

-- Create RLS policy for the view
ALTER VIEW member_summary SET (security_invoker = true);
