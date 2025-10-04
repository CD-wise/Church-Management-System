-- Enable RLS on members table if not already enabled
ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow admin insert members" ON members;
DROP POLICY IF EXISTS "Allow admin read members" ON members;
DROP POLICY IF EXISTS "Allow admin update members" ON members;
DROP POLICY IF EXISTS "Allow admin delete members" ON members;

-- Create policies that allow admins to manage members
-- Policy for INSERT: Allow admins to insert new members
CREATE POLICY "Allow admin insert members" ON members
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM admins 
    WHERE admins.user_id = auth.uid()
  )
);

-- Policy for SELECT: Allow admins to read all members
CREATE POLICY "Allow admin read members" ON members
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM admins 
    WHERE admins.user_id = auth.uid()
  )
);

-- Policy for UPDATE: Allow admins to update members
CREATE POLICY "Allow admin update members" ON members
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM admins 
    WHERE admins.user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM admins 
    WHERE admins.user_id = auth.uid()
  )
);

-- Policy for DELETE: Allow admins to delete members
CREATE POLICY "Allow admin delete members" ON members
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM admins 
    WHERE admins.user_id = auth.uid()
  )
);
