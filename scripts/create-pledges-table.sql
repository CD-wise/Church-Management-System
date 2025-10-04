-- Create pledges table for church pledge management system
CREATE TABLE IF NOT EXISTS pledges (
    id SERIAL PRIMARY KEY,
    member_name VARCHAR(255) NOT NULL,
    pledge_amount DECIMAL(10, 2) NOT NULL CHECK (pledge_amount > 0),
    task_description TEXT NOT NULL,
    pledge_date DATE NOT NULL DEFAULT CURRENT_DATE,
    total_paid DECIMAL(10, 2) DEFAULT 0.00 CHECK (total_paid >= 0),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'partial', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create payments table to track individual payments for each pledge
CREATE TABLE IF NOT EXISTS pledge_payments (
    id SERIAL PRIMARY KEY,
    pledge_id INTEGER NOT NULL REFERENCES pledges(id) ON DELETE CASCADE,
    payment_amount DECIMAL(10, 2) NOT NULL CHECK (payment_amount > 0),
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    payment_method VARCHAR(50) DEFAULT 'cash',
    notes TEXT,
    recorded_by VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_pledges_member_name ON pledges(member_name);
CREATE INDEX IF NOT EXISTS idx_pledges_status ON pledges(status);
CREATE INDEX IF NOT EXISTS idx_pledges_date ON pledges(pledge_date);
CREATE INDEX IF NOT EXISTS idx_pledge_payments_pledge_id ON pledge_payments(pledge_id);
CREATE INDEX IF NOT EXISTS idx_pledge_payments_date ON pledge_payments(payment_date);

-- Create a function to automatically update the pledge status and total_paid
CREATE OR REPLACE FUNCTION update_pledge_status()
RETURNS TRIGGER AS $$
BEGIN
    -- Update the total_paid amount for the pledge
    UPDATE pledges 
    SET total_paid = (
        SELECT COALESCE(SUM(payment_amount), 0) 
        FROM pledge_payments 
        WHERE pledge_id = NEW.pledge_id
    ),
    updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.pledge_id;
    
    -- Update the status based on payment completion
    UPDATE pledges 
    SET status = CASE 
        WHEN total_paid >= pledge_amount THEN 'completed'
        WHEN total_paid > 0 THEN 'partial'
        ELSE 'pending'
    END,
    updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.pledge_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update pledge status when payments are added
CREATE TRIGGER trigger_update_pledge_status
    AFTER INSERT OR UPDATE OR DELETE ON pledge_payments
    FOR EACH ROW
    EXECUTE FUNCTION update_pledge_status();

-- Create a view for easy pledge reporting with calculated balances
CREATE OR REPLACE VIEW pledge_summary AS
SELECT 
    p.id,
    p.member_name,
    p.task_description,
    p.pledge_amount,
    p.total_paid,
    (p.pledge_amount - p.total_paid) AS balance_owing,
    p.status,
    p.pledge_date,
    p.created_at,
    p.updated_at,
    COUNT(pp.id) as payment_count,
    MAX(pp.payment_date) as last_payment_date
FROM pledges p
LEFT JOIN pledge_payments pp ON p.id = pp.pledge_id
GROUP BY p.id, p.member_name, p.task_description, p.pledge_amount, 
         p.total_paid, p.status, p.pledge_date, p.created_at, p.updated_at
ORDER BY p.pledge_date DESC, p.member_name;

-- Insert some sample data (optional - remove if not needed)
INSERT INTO pledges (member_name, pledge_amount, task_description, pledge_date) VALUES
('John Smith', 500.00, 'Church Building Fund', '2024-01-15'),
('Mary Johnson', 250.00, 'Youth Ministry Equipment', '2024-01-20'),
('David Wilson', 1000.00, 'New Sound System', '2024-02-01'),
('Sarah Brown', 300.00, 'Sunday School Materials', '2024-02-10');

-- Add some sample payments
INSERT INTO pledge_payments (pledge_id, payment_amount, payment_date, payment_method, notes) VALUES
(1, 200.00, '2024-01-20', 'cash', 'First installment'),
(1, 150.00, '2024-02-15', 'check', 'Second payment'),
(2, 250.00, '2024-01-25', 'cash', 'Full payment'),
(3, 300.00, '2024-02-05', 'bank_transfer', 'Partial payment');

-- Grant necessary permissions (adjust role names as needed)
GRANT SELECT, INSERT, UPDATE, DELETE ON pledges TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON pledge_payments TO authenticated;
GRANT SELECT ON pledge_summary TO authenticated;
GRANT USAGE ON SEQUENCE pledges_id_seq TO authenticated;
GRANT USAGE ON SEQUENCE pledge_payments_id_seq TO authenticated;

-- Enable Row Level Security (RLS) if using Supabase
ALTER TABLE pledges ENABLE ROW LEVEL SECURITY;
ALTER TABLE pledge_payments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (adjust as needed for your authentication system)
CREATE POLICY "Enable all operations for authenticated users" ON pledges
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Enable all operations for authenticated users" ON pledge_payments
    FOR ALL USING (auth.role() = 'authenticated');
