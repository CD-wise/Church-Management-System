-- Create the church-gallery storage bucket
-- This should be run in the Supabase SQL editor

-- First, create the bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('church-gallery', 'church-gallery', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Public read access for church gallery" ON storage.objects;
DROP POLICY IF EXISTS "Admin upload access for church gallery" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete access for church gallery" ON storage.objects;

-- Set up RLS policies for the bucket
-- Allow public read access (no recursion risk)
CREATE POLICY "Public read access for church gallery" ON storage.objects
FOR SELECT USING (bucket_id = 'church-gallery');

-- Allow authenticated users to upload (simplified check)
CREATE POLICY "Admin upload access for church gallery" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'church-gallery' 
  AND auth.uid() IS NOT NULL
);

-- Allow authenticated users to delete (simplified check)
CREATE POLICY "Admin delete access for church gallery" ON storage.objects
FOR DELETE USING (
  bucket_id = 'church-gallery' 
  AND auth.uid() IS NOT NULL
);

-- Update the gallery_images table to include storage_path
ALTER TABLE gallery_images 
ADD COLUMN IF NOT EXISTS storage_path TEXT;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_gallery_images_storage_path 
ON gallery_images(storage_path);
