-- Fix infinite recursion in admin policies
-- This script removes problematic RLS policies and creates simple ones

-- Drop all existing policies on admins table
DROP POLICY IF EXISTS "Admins can view all admins" ON admins;
DROP POLICY IF EXISTS "Only admins can insert admins" ON admins;
DROP POLICY IF EXISTS "Only admins can update admins" ON admins;
DROP POLICY IF EXISTS "Only admins can delete admins" ON admins;

-- Disable RLS temporarily to fix the issue
ALTER TABLE admins DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS with simple policies
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Create simple policies that don't cause recursion
CREATE POLICY "Allow authenticated users to read admins" ON admins
FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Allow service role to manage admins" ON admins
FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- Verify the admin user exists
SELECT 
    u.id as user_id,
    u.email,
    a.id as admin_id,
    'Admin user verified' as status
FROM auth.users u
LEFT JOIN admins a ON u.id = a.user_id
WHERE u.email = 'benjaminabakah@gmail.com';
