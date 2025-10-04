-- First, you need to create the user through Supabase Auth Dashboard or sign up
-- Email: benjaminabakah@gmail.com
-- Password: admin123

-- Then run this script to add them as an admin
-- Note: Replace 'USER_ID_HERE' with the actual UUID from auth.users table after creating the user

-- Insert admin record (you'll need to get the user_id from auth.users after creating the account)
-- This is a template - you'll need to update the user_id after creating the user in Supabase Auth

-- Step 1: Create the user account first through Supabase Auth Dashboard or by signing up
-- Step 2: Get the user ID from auth.users table
-- Step 3: Run this insert with the actual user ID

-- Example insert (replace with actual user_id):
-- INSERT INTO admins (user_id, email) 
-- VALUES ('ACTUAL_USER_ID_FROM_AUTH_USERS', 'benjaminabakah@gmail.com');

-- Alternative: Use this query to find and insert the admin after user creation
DO $$
DECLARE
    admin_user_id UUID;
BEGIN
    -- Try to find the user by email in auth.users
    SELECT id INTO admin_user_id 
    FROM auth.users 
    WHERE email = 'benjaminabakah@gmail.com' 
    LIMIT 1;
    
    -- If user exists, add them as admin
    IF admin_user_id IS NOT NULL THEN
        INSERT INTO admins (user_id, email) 
        VALUES (admin_user_id, 'benjaminabakah@gmail.com')
        ON CONFLICT (user_id) DO NOTHING;
        
        RAISE NOTICE 'Admin user added successfully with ID: %', admin_user_id;
    ELSE
        RAISE NOTICE 'User with email benjaminabakah@gmail.com not found. Please create the user account first.';
    END IF;
END $$;
