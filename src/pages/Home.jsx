import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiUsers, FiShield, FiHeart, FiArrowRight } from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: FiCalendar,
      title: 'Easy Appointments',
      description: 'Book and manage appointments with your preferred doctors seamlessly.'
    },
    {
      icon: FiUsers,
      title: 'Expert Doctors',
      description: 'Access a wide network of qualified healthcare professionals.'
    },
    {
      icon: FiShield,
      title: 'Secure & Private',
      description: 'Your health data is protected with industry-standard security.'
    },
    {
      icon: FiHeart,
      title: '24/7 Support',
      description: 'Get help anytime with our AI-powered support system.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Pakenham PMS
              </h1>
            </div>
            <div className="flex space-x-3">
              <Link 
                to="/login" 
                className="px-5 py-2.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors duration-200"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 shadow-sm"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Modern Healthcare
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Management</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 md:mt-6">
            Streamline your healthcare journey with our comprehensive patient management system.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors duration-200 shadow-sm"
            >
              Get Started
              <FiArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/login" 
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors duration-200"
            >
              Existing User
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 md:mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Our Platform</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              Designed with both patients and healthcare providers in mind
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100 text-center"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 text-indigo-600 rounded-lg mb-5">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <div className="bg-indigo-600 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold text-white">Ready to get started?</h2>
          <p className="mt-2 text-indigo-100 max-w-2xl mx-auto">
            Join thousands of patients and healthcare providers using our platform
          </p>
          <div className="mt-6">
            <Link 
              to="/register" 
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-indigo-600 bg-white rounded-lg hover:bg-gray-50 transition-colors duration-200 shadow-sm"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;