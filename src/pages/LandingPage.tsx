import { Link } from 'react-router-dom';
import { Clock, MapPin, Shield, CreditCard, Phone, Star, CheckCircle } from 'lucide-react';

export default function LandingPage() {
  const services = [
    { name: 'Towing Service', description: 'Safe vehicle transport to your preferred location' },
    { name: 'Jump Start', description: 'Dead battery? We\'ll get you running in minutes' },
    { name: 'Flat Tire Change', description: 'Quick tire replacement roadside service' },
    { name: 'Lockout Service', description: 'Locked out? We\'ll get you back in safely' },
    { name: 'Fuel Delivery', description: 'Emergency fuel delivery when you\'re running empty' },
    { name: '24/7 Support', description: 'Round-the-clock assistance when you need it most' }
  ];

  const features = [
    { icon: Clock, title: 'Fast Response', description: 'Average 15-minute response time in Atlanta' },
    { icon: MapPin, title: 'GPS Tracking', description: 'Real-time location sharing and driver tracking' },
    { icon: Shield, title: 'Insured & Licensed', description: 'Fully licensed professionals you can trust' },
    { icon: CreditCard, title: 'Secure Payments', description: 'Safe and secure payment processing' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/background.jpg" 
            alt="Roadside assistance background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Atlanta's Fastest
                <span className="block text-orange-300">Roadside Assistance</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Stranded on the road? Atlanta's Rapid Recovery Roadside gets you moving again with professional, 
                reliable roadside assistance throughout Atlanta, GA. Available 24/7 with industry-leading response times.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/request"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 text-center shadow-lg"
                >
                  Request Help Now
                </Link>
                <a
                  href="tel:+17708556670"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call +1 770 855 6670
                </a>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-12 flex flex-col sm:flex-row gap-6 text-blue-100">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>24/7 Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>15 Min Avg Response</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Tow truck on highway" 
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Emergency Status</h3>
                  <div className="inline-flex items-center bg-green-500 text-white px-4 py-2 rounded-full">
                    <div className="w-3 h-3 bg-green-200 rounded-full mr-2 animate-pulse"></div>
                    <span className="font-semibold">All Units Available</span>
                  </div>
                </div>
                <div className="space-y-4 text-blue-100">
                  <div className="flex justify-between">
                    <span>Average Response Time</span>
                    <span className="font-bold text-orange-300">15 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coverage Area</span>
                    <span className="font-bold text-orange-300">Atlanta Metro</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Customer Rating</span>
                    <span className="font-bold text-orange-300 flex items-center gap-1">
                      4.9 <Star className="w-4 h-4 fill-current" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Rapid Recovery Roadside?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine cutting-edge technology with experienced professionals to deliver 
              the fastest, most reliable roadside assistance in Atlanta.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const images = [
                'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
              ];
              return (
                <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                  <div className="h-32 overflow-hidden">
                    <img 
                      src={images[index]} 
                      alt={feature.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 -mt-10 relative z-10">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Area Map */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Atlanta Metro Service Area
            </h2>
            <p className="text-xl text-gray-600">
              We provide 24/7 roadside assistance throughout the Atlanta metropolitan area.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="relative" style={{ height: '500px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424165.4485524621!2d-84.68408239999999!3d33.7489954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5045d6993098d%3A0x66fede2f990b630b!2sAtlanta%2C%20GA!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Atlanta Metro Service Area"
              ></iframe>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white bg-opacity-75 rounded-lg px-6 py-4 text-center">
                  <h3 className="font-bold text-xl text-blue-600">Atlanta Metro Coverage</h3>
                  <p className="text-gray-700">Serving all neighborhoods and suburbs</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-blue-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-gray-600">Cities Covered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">24/7</div>
                  <div className="text-sm text-gray-600">Always Available</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">15min</div>
                  <div className="text-sm text-gray-600">Avg Response</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/_Atlanta's Premier Roadside Assistance – PRE Rapid Recovery Delivers!_.jpg" 
            alt="Atlanta skyline" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Complete Roadside Services
            </h2>
            <p className="text-xl text-gray-600">
              From minor issues to major breakdowns, we've got you covered.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group hover:bg-blue-50 rounded-xl p-6 transition-colors bg-white/80 backdrop-blur-sm shadow-sm">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-600 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Don't Let Car Trouble Ruin Your Day
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get fast, professional roadside assistance with just a few clicks. 
            Our team is standing by to help you get back on the road safely.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started - It's Free
            </Link>
            <Link
              to="/request"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Request Service Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}