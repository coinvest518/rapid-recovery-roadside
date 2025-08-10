-- Service Requests Table
CREATE TABLE IF NOT EXISTS service_requests (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  service_type VARCHAR(50) NOT NULL,
  location JSONB NOT NULL,
  vehicle_info JSONB NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  driver_info JSONB,
  estimated_arrival VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Users Table (if needed)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);