import { Link } from 'react-router-dom';
import { Plus, Clock, CheckCircle, AlertCircle, Car, MapPin } from 'lucide-react';
import { useUser } from '../contexts/AuthContext';
import { useService } from '../contexts/ServiceContext';
import InteractiveMap from '../components/InteractiveMap';

export default function Dashboard() {
  const user = useUser();
  const { requests } = useService();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      case 'dispatched': return 'text-orange-600 bg-orange-100';
      case 'pending': return 'text-gray-600 bg-gray-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'in-progress': return Clock;
      case 'dispatched': return Car;
      case 'pending': return Clock;
      case 'cancelled': return AlertCircle;
      default: return Clock;
    }
  };

  const formatStatus = (status: string) => {
    return status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.displayName || 'User'}!
          </h1>
          <p className="text-gray-600">
            Manage your roadside assistance requests and account settings.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/request"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg"
          >
            <Plus className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Request Service</h3>
            <p className="text-blue-100">Need roadside assistance? Start a new request.</p>
          </Link>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Clock className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Active Requests</h3>
            <p className="text-3xl font-bold text-orange-500">
              {requests.filter(r => ['pending', 'dispatched', 'in-progress'].includes(r.status)).length}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <CheckCircle className="w-8 h-8 text-green-500 mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Completed</h3>
            <p className="text-3xl font-bold text-green-500">
              {requests.filter(r => r.status === 'completed').length}
            </p>
          </div>
        </div>

        {/* Map Overview */}
        {requests.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Service Locations</h2>
            </div>
            <div className="p-6">
              <InteractiveMap
                center={[33.749, -84.388]}
                zoom={11}
                height="300px"
                markers={requests.slice(0, 5).map((req) => ({
                  position: [req.location.coordinates.lat, req.location.coordinates.lng] as [number, number],
                  popup: `${req.service_type} - ${req.location.address}`,
                  type: (req.status === 'completed' ? 'destination' : req.status === 'in-progress' ? 'driver' : 'user') as 'destination' | 'driver' | 'user'
                }))}
              />
            </div>
          </div>
        )}

        {/* Recent Requests */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Recent Requests</h2>
          </div>

          {requests.length === 0 ? (
            <div className="p-12 text-center">
              <Car className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No requests yet</h3>
              <p className="text-gray-600 mb-6">
                When you need roadside assistance, your requests will appear here.
              </p>
              <Link
                to="/request"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Make Your First Request
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {requests.map((request) => {
                const StatusIcon = getStatusIcon(request.status);
                return (
                  <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 mr-3">
                            {request.service_type === 'towing' && 'Towing Service'}
                            {request.service_type === 'jumpstart' && 'Jump Start'}
                            {request.service_type === 'flattire' && 'Flat Tire Change'}
                            {request.service_type === 'lockout' && 'Vehicle Lockout'}
                            {request.service_type === 'fuel' && 'Fuel Delivery'}
                            {request.service_type === 'other' && 'Other Service'}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                            {formatStatus(request.status)}
                          </span>
                        </div>
                        
                        <div className="space-y-1 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Car className="w-4 h-4 mr-2" />
                            <span>
                              {request.vehicle_info.year} {request.vehicle_info.make} {request.vehicle_info.model} ({request.vehicle_info.color})
                            </span>
                          </div>
                          <div className="flex items-start">
                            <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{request.location.address}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            {new Date(request.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit'
                            })}
                          </span>
                          <span className="text-lg font-bold text-blue-600">
                            ${request.cost}
                          </span>
                        </div>
                      </div>

                      <div className="ml-4 flex flex-col items-end space-y-2">
                        <StatusIcon className={`w-6 h-6 ${getStatusColor(request.status).split(' ')[0]}`} />
                        {['dispatched', 'in-progress'].includes(request.status) && (
                          <Link
                            to={`/tracking/${request.id}`}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Track →
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="#"
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow text-center"
          >
            <h4 className="font-medium text-gray-900 mb-1">Account Settings</h4>
            <p className="text-sm text-gray-600">Update your profile and preferences</p>
          </a>
          
          <a
            href="#"
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow text-center"
          >
            <h4 className="font-medium text-gray-900 mb-1">Payment Methods</h4>
            <p className="text-sm text-gray-600">Manage your payment options</p>
          </a>
          
          <a
            href="#"
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow text-center"
          >
            <h4 className="font-medium text-gray-900 mb-1">Service History</h4>
            <p className="text-sm text-gray-600">View all past requests</p>
          </a>
          
          <a
            href="#"
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow text-center"
          >
            <h4 className="font-medium text-gray-900 mb-1">Support</h4>
            <p className="text-sm text-gray-600">Get help and contact us</p>
          </a>
        </div>
      </div>
    </div>
  );
}