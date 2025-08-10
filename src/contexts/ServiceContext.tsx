import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createServiceRequest, getServiceRequests, updateServiceRequestStatus } from '../lib/database';
import { useUser } from './AuthContext';

interface ServiceRequest {
  id: string;
  user_id: string;
  service_type: string;
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
  };
  vehicle_info: {
    make: string;
    model: string;
    year: string;
    color: string;
  };
  description: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'in-progress' | 'completed' | 'cancelled';
  estimated_arrival?: string;
  driver_info?: {
    name: string;
    phone: string;
    vehicleInfo: string;
  };
  cost?: number;
  created_at: string;
}

interface ServiceContextType {
  requests: ServiceRequest[];
  createRequest: (request: Omit<ServiceRequest, 'id' | 'created_at' | 'status'>) => Promise<string>;
  updateRequestStatus: (id: string, status: ServiceRequest['status']) => Promise<void>;
  getRequest: (id: string) => ServiceRequest | undefined;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export function useService() {
  const context = useContext(ServiceContext);
  if (context === undefined) {
    throw new Error('useService must be used within a ServiceProvider');
  }
  return context;
}

interface ServiceProviderProps {
  children: ReactNode;
}

export function ServiceProvider({ children }: ServiceProviderProps) {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const user = useUser() as { id: string } | null;

  // Fetch requests for the logged-in user
  useEffect(() => {
    async function fetchRequests() {
      if (user && user.id) {
        try {
          const dbRequests: any[] = await getServiceRequests(user.id);
          // Map each db result to ServiceRequest type
          const typedRequests = dbRequests.map((r: any) => ({
            ...r,
            location: typeof r.location === 'string' ? JSON.parse(r.location) : r.location,
            vehicle_info: typeof r.vehicle_info === 'string' ? JSON.parse(r.vehicle_info) : r.vehicle_info,
            driver_info: r.driver_info && typeof r.driver_info === 'string' ? JSON.parse(r.driver_info) : r.driver_info
          }));
          setRequests(typedRequests);
        } catch (e) {
          setRequests([]);
        }
      } else {
        setRequests([]);
      }
    }
    fetchRequests();
  }, [user]);

  // Create a new request in the database
  const createRequest = async (request: Omit<ServiceRequest, 'id' | 'created_at' | 'status'>) => {
    if (!user || !user.id) throw new Error('User not authenticated');
    const dbRequest = await createServiceRequest({
      userId: user.id,
      serviceType: request.service_type,
      location: request.location,
      vehicleInfo: request.vehicle_info,
      description: request.description
    });
    // Map db result to ServiceRequest type
    const typedRequest: ServiceRequest = {
      id: dbRequest.id,
      user_id: dbRequest.user_id,
      service_type: dbRequest.service_type,
      location: typeof dbRequest.location === 'string' ? JSON.parse(dbRequest.location) : dbRequest.location,
      vehicle_info: typeof dbRequest.vehicle_info === 'string' ? JSON.parse(dbRequest.vehicle_info) : dbRequest.vehicle_info,
      description: dbRequest.description,
      status: dbRequest.status,
      estimated_arrival: dbRequest.estimated_arrival,
      driver_info: dbRequest.driver_info && typeof dbRequest.driver_info === 'string' ? JSON.parse(dbRequest.driver_info) : dbRequest.driver_info,
      cost: dbRequest.cost,
      created_at: dbRequest.created_at
    };
    setRequests(prev => [typedRequest, ...prev]);
    return typedRequest.id;
  };

  // Update request status in the database
  const updateRequestStatusHandler = async (id: string, status: ServiceRequest['status']) => {
    const updated = await updateServiceRequestStatus(id, status);
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: updated.status } : req));
  };

  // Get a request by ID
  const getRequest = (id: string) => {
    return requests.find(req => req.id === id);
  };

  return (
    <ServiceContext.Provider value={{ requests, createRequest, updateRequestStatus: updateRequestStatusHandler, getRequest }}>
      {children}
    </ServiceContext.Provider>
  );
}