-- PRODUCTION ADMIN SETUP SCRIPT
-- 
-- This script should be run AFTER creating the user in Supabase Dashboard
-- 
-- STEP 1: Create user in Supabase Dashboard
-- Go to: https://supabase.com/dashboard
-- Navigate to: Your Project → Authentication → Users → Add User
-- 
-- Create user with:
-- Email: benjaminabakah@gmail.com
-- Password: admin123 (or your preferred secure password)
-- 
-- STEP 2: Run this script in Supabase SQL Editor

-- Insert the user as admin
INSERT INTO admins (user_id, email) 
SELECT id, 'benjaminabakah@gmail.com' 
FROM auth.users 
WHERE email = 'benjaminabakah@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- Verify the admin was created successfully
SELECT 
    u.id as user_id,
    u.email,
    u.created_at as user_created,
    a.created_at as admin_created,
    'SUCCESS: Admin user configured' as status
FROM auth.users u
INNER JOIN admins a ON u.id = a.user_id
WHERE u.email = 'benjaminabakah@gmail.com';

-- If no results above, check if user exists
SELECT 
    id,
    email,
    created_at,
    'User exists but not in admins table - run the INSERT statement above' as status
FROM auth.users 
WHERE email = 'benjaminabakah@gmail.com';
