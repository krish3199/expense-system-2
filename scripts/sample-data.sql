-- Sample data for testing the Expense Management System
-- Insert demo users
INSERT INTO users (_id, name, email, password, role) VALUES
('507f1f77bcf86cd799439011', 'Admin User', 'admin@demo.com', '$2b$10$hashedpassword1', 'admin'),
('507f1f77bcf86cd799439012', 'Employee User', 'employee@demo.com', '$2b$10$hashedpassword2', 'employee');

-- Insert sample clients
INSERT INTO clients (_id, client_name, company_name, email, phone, address, service_name, additional_services, status, total_paid, total_pending) VALUES
('507f1f77bcf86cd799439021', 'John Smith', 'Acme Corporation', 'john@acme.com', '+1-555-0123', '123 Business St, New York, NY 10001', 'Web Development', '["SEO Optimization", "Maintenance"]', 'active', 15000.00, 5000.00),
('507f1f77bcf86cd799439022', 'Sarah Johnson', 'Tech Solutions Inc', 'sarah@techsol.com', '+1-555-0124', '456 Tech Ave, San Francisco, CA 94105', 'Mobile App Development', '["UI/UX Design", "App Store Optimization"]', 'active', 25000.00, 10000.00),
('507f1f77bcf86cd799439023', 'Michael Brown', 'Digital Marketing Pro', 'michael@digipro.com', '+1-555-0125', '789 Marketing Blvd, Chicago, IL 60601', 'Digital Marketing', '["Social Media Management", "Content Creation"]', 'active', 8000.00, 2000.00),
('507f1f77bcf86cd799439024', 'Emily Davis', 'StartupXYZ', 'emily@startupxyz.com', '+1-555-0126', '321 Innovation Dr, Austin, TX 73301', 'Full Stack Development', '["Database Design", "API Development"]', 'pending', 0.00, 15000.00),
('507f1f77bcf86cd799439025', 'Robert Wilson', 'Enterprise Solutions', 'robert@enterprise.com', '+1-555-0127', '654 Corporate Way, Boston, MA 02101', 'Enterprise Software', '["Training", "Support"]', 'active', 45000.00, 0.00);

-- Insert sample expenses
INSERT INTO expenses (_id, expense_date, expense_details, category, amount, client_id, status, created_by) VALUES
('507f1f77bcf86cd799439031', '2024-01-15', 'Office rent for January 2024', 'Office Supplies', 2000.00, NULL, 'approved', '507f1f77bcf86cd799439011'),
('507f1f77bcf86cd799439032', '2024-01-10', 'Software licenses renewal (Adobe Creative Suite)', 'Software', 500.00, NULL, 'approved', '507f1f77bcf86cd799439011'),
('507f1f77bcf86cd799439033', '2024-01-20', 'Client meeting travel expenses', 'Travel', 350.00, '507f1f77bcf86cd799439021', 'approved', '507f1f77bcf86cd799439012'),
('507f1f77bcf86cd799439034', '2024-01-25', 'Marketing campaign for client project', 'Marketing', 1200.00, '507f1f77bcf86cd799439022', 'pending', '507f1f77bcf86cd799439012'),
('507f1f77bcf86cd799439035', '2024-02-01', 'New development equipment', 'Equipment', 800.00, NULL, 'approved', '507f1f77bcf86cd799439011'),
('507f1f77bcf86cd799439036', '2024-02-05', 'Client service maintenance', 'Client Service', 450.00, '507f1f77bcf86cd799439023', 'approved', '507f1f77bcf86cd799439012'),
('507f1f77bcf86cd799439037', '2024-02-10', 'Utility bills for February', 'Utilities', 300.00, NULL, 'approved', '507f1f77bcf86cd799439011');

-- Insert sample payments
INSERT INTO payments (_id, client_id, service_cost, paid_amount, pending_amount, payment_date, payment_method, status, notes) VALUES
('507f1f77bcf86cd799439041', '507f1f77bcf86cd799439021', 20000.00, 15000.00, 5000.00, '2024-01-15', 'Bank Transfer', 'partial', 'First installment received, remaining due in 30 days'),
('507f1f77bcf86cd799439042', '507f1f77bcf86cd799439022', 35000.00, 25000.00, 10000.00, '2024-01-20', 'Credit Card', 'partial', 'Partial payment, final payment scheduled for next month'),
('507f1f77bcf86cd799439043', '507f1f77bcf86cd799439023', 10000.00, 8000.00, 2000.00, '2024-01-25', 'Check', 'partial', 'Most of the payment received'),
('507f1f77bcf86cd799439044', '507f1f77bcf86cd799439025', 45000.00, 45000.00, 0.00, '2024-02-01', 'Bank Transfer', 'completed', 'Full payment received for enterprise project'),
('507f1f77bcf86cd799439045', '507f1f77bcf86cd799439024', 15000.00, 0.00, 15000.00, '2024-02-15', 'Pending', 'pending', 'Project started, payment pending');

-- Insert sample employees
INSERT INTO employees (_id, employee_name, email, phone, skills, work_expertise, assigned_clients, status, salary, join_date) VALUES
('507f1f77bcf86cd799439051', 'Alice Johnson', 'alice@company.com', '+1-555-0201', '["React", "Node.js", "MongoDB", "TypeScript"]', 'Full Stack Development', '["507f1f77bcf86cd799439021", "507f1f77bcf86cd799439024"]', 'active', 75000.00, '2023-01-15'),
('507f1f77bcf86cd799439052', 'Bob Wilson', 'bob@company.com', '+1-555-0202', '["UI/UX Design", "Figma", "Adobe Creative Suite", "Prototyping"]', 'UI/UX Design', '["507f1f77bcf86cd799439022"]', 'active', 65000.00, '2023-03-01'),
('507f1f77bcf86cd799439053', 'Carol Martinez', 'carol@company.com', '+1-555-0203', '["Digital Marketing", "SEO", "Google Ads", "Analytics"]', 'Digital Marketing', '["507f1f77bcf86cd799439023"]', 'active', 55000.00, '2023-05-15'),
('507f1f77bcf86cd799439054', 'David Lee', 'david@company.com', '+1-555-0204', '["Python", "Django", "PostgreSQL", "AWS"]', 'Backend Development', '["507f1f77bcf86cd799439025"]', 'active', 80000.00, '2023-02-01'),
('507f1f77bcf86cd799439055', 'Eva Chen', 'eva@company.com', '+1-555-0205', '["Project Management", "Agile", "Scrum", "Team Leadership"]', 'Project Management', '["507f1f77bcf86cd799439021", "507f1f77bcf86cd799439022", "507f1f77bcf86cd799439025"]', 'active', 70000.00, '2023-04-01'),
('507f1f77bcf86cd799439056', 'Frank Rodriguez', 'frank@company.com', '+1-555-0206', '["DevOps", "Docker", "Kubernetes", "CI/CD"]', 'DevOps Engineering', '[]', 'on-leave', 85000.00, '2023-06-01');

-- Insert employee-client assignments
INSERT INTO employee_client_assignments (_id, employee_id, client_id, assigned_date, status, notes) VALUES
('507f1f77bcf86cd799439061', '507f1f77bcf86cd799439051', '507f1f77bcf86cd799439021', '2024-01-01', 'active', 'Lead developer for web development project'),
('507f1f77bcf86cd799439062', '507f1f77bcf86cd799439051', '507f1f77bcf86cd799439024', '2024-01-15', 'active', 'Full stack development for startup project'),
('507f1f77bcf86cd799439063', '507f1f77bcf86cd799439052', '507f1f77bcf86cd799439022', '2024-01-10', 'active', 'UI/UX design for mobile app'),
('507f1f77bcf86cd799439064', '507f1f77bcf86cd799439053', '507f1f77bcf86cd799439023', '2024-01-20', 'active', 'Digital marketing campaign management'),
('507f1f77bcf86cd799439065', '507f1f77bcf86cd799439054', '507f1f77bcf86cd799439025', '2024-02-01', 'active', 'Backend development for enterprise solution'),
('507f1f77bcf86cd799439066', '507f1f77bcf86cd799439055', '507f1f77bcf86cd799439021', '2024-01-01', 'active', 'Project management for Acme Corp project'),
('507f1f77bcf86cd799439067', '507f1f77bcf86cd799439055', '507f1f77bcf86cd799439022', '2024-01-10', 'active', 'Project management for Tech Solutions project'),
('507f1f77bcf86cd799439068', '507f1f77bcf86cd799439055', '507f1f77bcf86cd799439025', '2024-02-01', 'active', 'Project management for Enterprise Solutions');
