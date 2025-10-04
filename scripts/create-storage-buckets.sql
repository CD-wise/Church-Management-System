-- Create storage buckets for images
INSERT INTO storage.buckets (id, name, public) VALUES 
('header-slides', 'header-slides', true),
('ministry-cards', 'ministry-cards', true),
('gallery-images', 'gallery-images', true),
-- Added leadership and events storage buckets
('leadership', 'leadership', true),
('events', 'events', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies
CREATE POLICY "Admins can upload header slide images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'header-slides' AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view header slide images" ON storage.objects
  FOR SELECT USING (bucket_id = 'header-slides');

CREATE POLICY "Admins can upload ministry card images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'ministry-cards' AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view ministry card images" ON storage.objects
  FOR SELECT USING (bucket_id = 'ministry-cards');

CREATE POLICY "Admins can upload gallery images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gallery-images' AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view gallery images" ON storage.objects
  FOR SELECT USING (bucket_id = 'gallery-images');

-- Added leadership storage policies
CREATE POLICY "Admins can upload leadership images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'leadership' AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view leadership images" ON storage.objects
  FOR SELECT USING (bucket_id = 'leadership');

-- Added events storage policies
CREATE POLICY "Admins can upload event images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'events' AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Public can view event images" ON storage.objects
  FOR SELECT USING (bucket_id = 'events');

-- Updated delete policy to include leadership and events buckets
CREATE POLICY "Admins can delete images" ON storage.objects
  FOR DELETE USING (
    bucket_id IN ('header-slides', 'ministry-cards', 'gallery-images', 'leadership', 'events') AND
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );
