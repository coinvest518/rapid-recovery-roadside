import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageCircle, Clock, CheckCircle, User } from 'lucide-react';
import { useService } from '../contexts/ServiceContext';
import InteractiveMap from '../components/InteractiveMap';

export default function TrackingPage() {
  const { requestId } = useParams();
  const { getRequest } = useService();
  const [currentTime, setCurrentTime] = useState(new Date());

  const request = getRequest(requestId || '');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!request) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Not Found</h2>
          <Link to="/dashboard" className="text-blue-600 hover:text-blue-800">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const getStatusSteps = () => {
    const steps = [
      { id: 'pending', label: 'Request Received', completed: true },
      { id: 'confirmed', label: 'Service Confirmed', completed: request.status !== 'pending' },
      { id: 'dispatched', label: 'Driver En Route', completed: ['dispatched', 'in-progress', 'completed'].includes(request.status) },
      { id: 'in-progress', label: 'Service in Progress', completed: ['in-progress', 'completed'].includes(request.status) },
      { id: 'completed', label: 'Service Complete', completed: request.status === 'completed' }
    ];
    return steps;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Track Your Service</h1>
            <span className="text-sm text-gray-500">Request #{request.id}</span>
          </div>
          <p className="text-gray-600">
            Real-time updates on your roadside assistance request.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Progress */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Service Status</h2>
              
              <div className="space-y-4">
                {getStatusSteps().map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-green-500' : 'bg-gray-200'
                    }`}>
                      {step.completed ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : (
                        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <p className={`font-medium ${
                        step.completed ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {step.label}
                      </p>
                      {step.id === request.status && (
                        <p className="text-sm text-blue-600">Current status</p>
                      )}
                    </div>
                    {index < getStatusSteps().length - 1 && (
                      <div className="absolute left-4 mt-8 w-px h-4 bg-gray-200 transform translate-y-full"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Live Map Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <InteractiveMap
                center={[request.location.coordinates.lat, request.location.coordinates.lng]}
                zoom={15}
                height="300px"
                markers={[
                  {
                    position: [request.location.coordinates.lat, request.location.coordinates.lng],
                    popup: `Your Location: ${request.location.address}`,
                    type: 'user'
                  },
                  ...(request.status === 'dispatched' || request.status === 'in-progress' ? [{
                    position: [request.location.coordinates.lat + 0.001, request.location.coordinates.lng + 0.001] as [number, number],
                    popup: `Driver: ${request.driver_info?.name || 'En Route'}`,
                    type: 'driver' as const
                  }] : [])
                ]}
              />
              <div className="p-4 text-center">
                <p className="text-gray-700 font-medium">Live Tracking Map</p>
                <p className="text-sm text-gray-500">
                  {request.status === 'dispatched' 
                    ? 'Driver is on the way to your location'
                    : request.status === 'in-progress'
                    ? 'Service technician is working on your vehicle'
                    : 'Waiting for driver assignment'
                  }
                </p>
              </div>
            </div>

            {/* Service Details */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Service Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Service Type</h4>
                  <p className="text-gray-600">
                    {request.service_type === 'towing' && 'Towing Service'}
                    {request.service_type === 'jumpstart' && 'Jump Start'}
                    {request.service_type === 'flattire' && 'Flat Tire Change'}
                    {request.service_type === 'lockout' && 'Vehicle Lockout'}
                    {request.service_type === 'fuel' && 'Fuel Delivery'}
                    {request.service_type === 'other' && 'Other Service'}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Vehicle</h4>
                  <p className="text-gray-600">
                    {request.vehicle_info.year} {request.vehicle_info.make} {request.vehicle_info.model}
                    <br />
                    <span className="text-sm">Color: {request.vehicle_info.color}</span>
                  </p>
                </div>
                
                <div className="md:col-span-2">
                  <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                  <p className="text-gray-600">{request.location.address}</p>
                </div>
                
                {request.description && (
                  <div className="md:col-span-2">
                    <h4 className="font-semibold text-gray-900 mb-2">Additional Details</h4>
                    <p className="text-gray-600">{request.description}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* ETA Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Estimated Arrival</h3>
                <p className="text-2xl font-bold text-blue-600 mb-1">
                  {request.estimated_arrival || '15-25 min'}
                </p>
                <p className="text-sm text-gray-500">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Driver Info */}
            {request.driver_info && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Your Driver</h3>
                
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{request.driver_info.name}</p>
                    <p className="text-sm text-gray-600">Professional Technician</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Vehicle:</p>
                  <p className="font-medium text-gray-900">{request.driver_info.vehicleInfo}</p>
                </div>

                <div className="space-y-2">
                  <a
                    href={`tel:${request.driver_info.phone}`}
                    className="flex items-center justify-center w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Driver
                  </a>
                  
                  <a
                    href={`sms:${request.driver_info.phone}`}
                    className="flex items-center justify-center w-full py-2 px-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Send Message
                  </a>
                </div>
              </div>
            )}

            {/* Cost Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Service Cost</h3>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Base Service Fee:</span>
                <span className="font-semibold text-gray-900">${request.cost}</span>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-700">
                  Payment will be processed after service completion. 
                  Final cost may vary based on actual service requirements.
                </p>
              </div>

              {request.status === 'completed' && (
                <Link
                  to={`/payment/${request.id}`}
                  className="mt-4 block w-full py-2 px-4 bg-green-600 text-white text-center rounded-lg hover:bg-green-700 transition-colors"
                >
                  Complete Payment
                </Link>
              )}
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-red-800 mb-2">Emergency Contact</h3>
              <p className="text-sm text-red-700 mb-3">
                If this is a life-threatening emergency, call 911 immediately.
              </p>
              <a
                href="tel:+1-770-855-6607"
                className="flex items-center justify-center w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Emergency Line
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}