import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Car, FileText, CreditCard, Clock, Navigation } from 'lucide-react';
import { useService } from '../contexts/ServiceContext';
import { useUser } from '../contexts/AuthContext';
import InteractiveMap from '../components/InteractiveMap';

const serviceTypes = [
  { id: 'towing', name: 'Towing Service', price: 120, description: 'Safe vehicle transport' },
  { id: 'jumpstart', name: 'Jump Start', price: 45, description: 'Dead battery assistance' },
  { id: 'flattire', name: 'Flat Tire Change', price: 60, description: 'Tire replacement service' },
  { id: 'lockout', name: 'Vehicle Lockout', price: 55, description: 'Key locked inside assistance' },
  { id: 'fuel', name: 'Fuel Delivery', price: 35, description: 'Emergency fuel delivery' },
  { id: 'other', name: 'Other Issue', price: 75, description: 'Other roadside assistance' }
];

export default function RequestService() {
  const [currentStep, setCurrentStep] = useState(0);
  const [userType, setUserType] = useState(''); // 'guest' or 'account'
  const [locationError, setLocationError] = useState('');
  const [formData, setFormData] = useState({
    location: {
      address: '',
      coordinates: { lat: 33.7490, lng: -84.3880 } // Default to Atlanta
    },
    vehicle: {
      make: '',
      model: '',
      year: '',
      color: ''
    },
    serviceType: '',
    description: '',
    estimatedArrival: '15-25 minutes',
    cost: 0
  });

  const { createRequest } = useService();
  const user = useUser();
  const navigate = useNavigate();

  const handleLocationDetect = () => {
    setLocationError('');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData(prev => ({
            ...prev,
            location: {
              ...prev.location,
              coordinates: { lat: latitude, lng: longitude }
            }
          }));
          // Simulate reverse geocoding
          setFormData(prev => ({
            ...prev,
            location: {
              ...prev.location,
              address: '1234 Peachtree St NE, Atlanta, GA 30309'
            }
          }));
        },
        (error) => {
          let errorMessage = '';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied. Please enable location services or enter your address manually.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable. Please enter your address manually.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out. Please try again or enter your address manually.';
              break;
            default:
              errorMessage = 'Unable to get your location. Please enter your address manually.';
              break;
          }
          setLocationError(errorMessage);
        }
      );
    } else {
      setLocationError('Geolocation is not supported by this browser. Please enter your address manually.');
    }
  };

  const handleServiceSelect = (serviceId: string) => {
    const service = serviceTypes.find(s => s.id === serviceId);
    setFormData(prev => ({
      ...prev,
      serviceType: serviceId,
      cost: service?.price || 0
    }));
  };

  const handleSubmit = () => {
    const requestId = createRequest({
      user_id: user?.id || 'guest-' + Date.now(),
      location: formData.location,
      vehicle_info: formData.vehicle,
      service_type: formData.serviceType,
      description: formData.description,
      estimated_arrival: formData.estimatedArrival,
      cost: formData.cost,
      user_type: userType
    });
    navigate(`/tracking/${requestId}`);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Roadside Assistance</h1>
          <p className="text-gray-600">We'll get you back on the road quickly and safely</p>
        </div>

        {/* Progress Bar */}
        {currentStep > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step}
                  </div>
                  {step < 4 && (
                    <div className={`h-1 w-full mx-2 ${
                      currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Location</span>
              <span>Vehicle</span>
              <span>Service</span>
              <span>Confirm</span>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Step 0: User Type Selection */}
          {currentStep === 0 && (
            <div className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">How would you like to proceed?</h2>
                <p className="text-gray-600">Choose your preferred way to request service</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => {
                    setUserType('guest');
                    setCurrentStep(1);
                  }}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200">
                      <Clock className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Continue as Guest</h3>
                    <p className="text-gray-600 mb-4">Quick service request without creating an account</p>
                    <ul className="text-sm text-gray-500 space-y-1">
                      <li>✓ Fastest way to get help</li>
                      <li>✓ No registration required</li>
                      <li>✓ Basic tracking available</li>
                    </ul>
                  </div>
                </button>

                <button
                  onClick={() => {
                    if (user) {
                      setUserType('account');
                      setCurrentStep(1);
                    } else {
                      navigate('/login');
                    }
                  }}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200">
                      <CreditCard className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {user ? 'Use My Account' : 'Create Account'}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {user ? 'Access your saved information and history' : 'Sign up for enhanced features and tracking'}
                    </p>
                    <ul className="text-sm text-gray-500 space-y-1">
                      <li>✓ Save vehicle information</li>
                      <li>✓ Service history</li>
                      <li>✓ Faster future requests</li>
                      <li>✓ Enhanced tracking</li>
                    </ul>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 1: Location */}
          {currentStep === 1 && (
            <div className="p-6">
              <div className="flex items-center mb-6">
                <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">Where are you located?</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={formData.location.address}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      location: { ...prev.location, address: e.target.value }
                    }))}
                    placeholder="Enter your current location"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <button
                  onClick={handleLocationDetect}
                  className="flex items-center justify-center w-full py-3 px-4 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Use My Current Location
                </button>

                {formData.location.address && (
                  <div className="mt-4">
                    <InteractiveMap
                      center={[formData.location.coordinates.lat, formData.location.coordinates.lng]}
                      zoom={15}
                      height="200px"
                      markers={[{
                        position: [formData.location.coordinates.lat, formData.location.coordinates.lng],
                        popup: formData.location.address,
                        type: 'user'
                      }]}
                      className="rounded-lg overflow-hidden"
                    />
                  </div>
                )}

                {locationError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-700">{locationError}</p>
                  </div>
                )}

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Tip:</strong> Make sure to provide an accurate location so our driver can find you quickly. 
                    Include landmarks or cross streets if helpful.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Vehicle Information */}
          {currentStep === 2 && (
            <div className="p-6">
              <div className="flex items-center mb-6">
                <Car className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">Tell us about your vehicle</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
                  <input
                    type="text"
                    value={formData.vehicle.make}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vehicle: { ...prev.vehicle, make: e.target.value }
                    }))}
                    placeholder="Toyota, Ford, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
                  <input
                    type="text"
                    value={formData.vehicle.model}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vehicle: { ...prev.vehicle, model: e.target.value }
                    }))}
                    placeholder="Camry, F-150, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                  <input
                    type="text"
                    value={formData.vehicle.year}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vehicle: { ...prev.vehicle, year: e.target.value }
                    }))}
                    placeholder="2020"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <input
                    type="text"
                    value={formData.vehicle.color}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vehicle: { ...prev.vehicle, color: e.target.value }
                    }))}
                    placeholder="White, Black, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Service Type */}
          {currentStep === 3 && (
            <div className="p-6">
              <div className="flex items-center mb-6">
                <FileText className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">What service do you need?</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {serviceTypes.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      formData.serviceType === service.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{service.name}</h3>
                      <span className="text-blue-600 font-bold">${service.price}</span>
                    </div>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Details (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    description: e.target.value
                  }))}
                  placeholder="Provide any additional information that might help our technician..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="p-6">
              <div className="flex items-center mb-6">
                <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-bold text-gray-900">Confirm Your Request</h2>
              </div>

              <div className="space-y-6">
                {/* Request Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Service Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service:</span>
                      <span className="font-medium">
                        {serviceTypes.find(s => s.id === formData.serviceType)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-medium">
                        {formData.vehicle.year} {formData.vehicle.make} {formData.vehicle.model}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium text-right max-w-xs">
                        {formData.location.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total Cost:</span>
                    <span className="text-2xl font-bold text-blue-600">${formData.cost}</span>
                  </div>
                  <div className="flex items-center mt-2 text-sm text-blue-700">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>Estimated arrival: {formData.estimatedArrival}</span>
                  </div>
                </div>

                {/* Terms */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-medium text-yellow-800 mb-2">Important Information:</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Payment will be processed after service completion</li>
                    <li>• Pricing may vary based on actual service requirements</li>
                    <li>• You'll receive real-time updates on your driver's location</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="bg-gray-50 px-6 py-4 flex justify-between">
            {currentStep > 0 && (
              <button
                onClick={prevStep}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Back
              </button>
            )}
            
            <div className="ml-auto">
              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={
                    (currentStep === 1 && !formData.location.address) ||
                    (currentStep === 2 && (!formData.vehicle.make || !formData.vehicle.model)) ||
                    (currentStep === 3 && !formData.serviceType)
                  }
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                >
                  Request Service
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}