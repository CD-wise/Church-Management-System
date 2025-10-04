-- Create storage buckets for images
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('header-images', 'header-images', true),
  ('ministry-images', 'ministry-images', true),
  ('gallery-images', 'gallery-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies
CREATE POLICY "Admin can upload header images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'header-images' AND
    EXISTS (
      SELECT 1 FROM public.admins 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can upload ministry images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'ministry-images' AND
    EXISTS (
      SELECT 1 FROM public.admins 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can upload gallery images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gallery-images' AND
    EXISTS (
      SELECT 1 FROM public.admins 
      WHERE user_id = auth.uid()
    )
  );

-- Public read access to all image buckets
CREATE POLICY "Public can view header images" ON storage.objects
  FOR SELECT USING (bucket_id = 'header-images');

CREATE POLICY "Public can view ministry images" ON storage.objects
  FOR SELECT USING (bucket_id = 'ministry-images');

CREATE POLICY "Public can view gallery images" ON storage.objects
  FOR SELECT USING (bucket_id = 'gallery-images');
