-- Add deaconess category to leadership table
ALTER TABLE leadership DROP CONSTRAINT IF EXISTS leadership_category_check;

ALTER TABLE leadership ADD CONSTRAINT leadership_category_check 
CHECK (category IN ('senior', 'elders', 'deacons', 'deaconess', 'ministry'));

-- Add comment to clarify categories
COMMENT ON COLUMN leadership.category IS 'Leadership categories: senior (Senior Leadership), elders (Elders), deacons (Deacons), deaconess (Deaconess), ministry (Ministry Leaders)';
