-- MongoDB Collections Schema (represented as SQL for documentation)
-- In a real MongoDB implementation, these would be collections with documents

-- Users Collection (for authentication)
CREATE TABLE users (
    _id VARCHAR(24) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'employee') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Clients Collection
CREATE TABLE clients (
    _id VARCHAR(24) PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    service_name VARCHAR(255) NOT NULL,
    additional_services JSON, -- Array of strings
    status ENUM('active', 'inactive', 'pending') DEFAULT 'active',
    total_paid DECIMAL(10,2) DEFAULT 0,
    total_pending DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Expenses Collection
CREATE TABLE expenses (
    _id VARCHAR(24) PRIMARY KEY,
    expense_date DATE NOT NULL,
    expense_details TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    client_id VARCHAR(24), -- Reference to clients._id
    receipt_url VARCHAR(500), -- URL to receipt file
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_by VARCHAR(24), -- Reference to users._id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(_id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(_id) ON DELETE SET NULL
);

-- Payments Collection
CREATE TABLE payments (
    _id VARCHAR(24) PRIMARY KEY,
    client_id VARCHAR(24) NOT NULL,
    service_cost DECIMAL(10,2) NOT NULL,
    paid_amount DECIMAL(10,2) NOT NULL,
    pending_amount DECIMAL(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    status ENUM('completed', 'partial', 'pending', 'overdue') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(_id) ON DELETE CASCADE
);

-- Employees Collection
CREATE TABLE employees (
    _id VARCHAR(24) PRIMARY KEY,
    employee_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    skills JSON, -- Array of strings
    work_expertise VARCHAR(255) NOT NULL,
    assigned_clients JSON, -- Array of client IDs
    status ENUM('active', 'inactive', 'on-leave') DEFAULT 'active',
    salary DECIMAL(10,2) NOT NULL,
    join_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Employee-Client Assignments (Many-to-Many relationship)
CREATE TABLE employee_client_assignments (
    _id VARCHAR(24) PRIMARY KEY,
    employee_id VARCHAR(24) NOT NULL,
    client_id VARCHAR(24) NOT NULL,
    assigned_date DATE NOT NULL,
    status ENUM('active', 'completed', 'paused') DEFAULT 'active',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(_id) ON DELETE CASCADE,
    FOREIGN KEY (client_id) REFERENCES clients(_id) ON DELETE CASCADE,
    UNIQUE KEY unique_assignment (employee_id, client_id)
);

-- Indexes for better performance
CREATE INDEX idx_clients_status ON clients(status);
CREATE INDEX idx_clients_email ON clients(email);
CREATE INDEX idx_expenses_date ON expenses(expense_date);
CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_expenses_client ON expenses(client_id);
CREATE INDEX idx_payments_client ON payments(client_id);
CREATE INDEX idx_payments_date ON payments(payment_date);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_employees_email ON employees(email);
