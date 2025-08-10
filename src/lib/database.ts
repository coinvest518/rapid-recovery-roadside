import { neon } from '@neondatabase/serverless';

// Use VITE_ prefixed env var for client-side access
const databaseUrl = import.meta.env.VITE_DATABASE_URL;

if (!databaseUrl) {
  throw new Error('VITE_DATABASE_URL is not defined');
}

const sql = neon(databaseUrl);

export { sql };

// Initialize database on import
initDatabase();

// Initialize database tables
export async function initDatabase() {
  try {
    await sql`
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
      )
    `;
    
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(20),
        created_at TIMESTAMP DEFAULT NOW()
      )
    `;
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
}

// Service request functions
export async function createServiceRequest(data: any) {
  const result = await sql`
    INSERT INTO service_requests (user_id, service_type, location, vehicle_info, description, status)
    VALUES (${data.userId}, ${data.serviceType}, ${JSON.stringify(data.location)}, ${JSON.stringify(data.vehicleInfo)}, ${data.description}, 'pending')
    RETURNING *
  `;
  return result[0];
}

export async function getServiceRequests(userId: string) {
  const result = await sql`
    SELECT * FROM service_requests 
    WHERE user_id = ${userId} 
    ORDER BY created_at DESC
  `;
  return result;
}

export async function updateServiceRequestStatus(requestId: string, status: string) {
  const result = await sql`
    UPDATE service_requests 
    SET status = ${status}, updated_at = NOW()
    WHERE id = ${requestId}
    RETURNING *
  `;
  return result[0];
}