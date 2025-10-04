-- Manual way to add admin after user creation
-- 
-- INSTRUCTIONS:
-- 1. First create user account with email: benjaminabakah@gmail.com and password: admin123
--    You can do this by:
--    a) Going to Supabase Dashboard > Authentication > Users > Add User
--    b) Or by using the sign up form on your website
--
-- 2. After creating the user, find their UUID by running:
--    SELECT id, email FROM auth.users WHERE email = 'benjaminabakah@gmail.com';
--
-- 3. Copy the UUID and replace 'PASTE_USER_UUID_HERE' below, then run this insert:

-- INSERT INTO admins (user_id, email) 
-- VALUES ('PASTE_USER_UUID_HERE', 'benjaminabakah@gmail.com');

-- Example with placeholder:
-- INSERT INTO admins (user_id, email) 
-- VALUES ('12345678-1234-1234-1234-123456789012', 'benjaminabakah@gmail.com');
