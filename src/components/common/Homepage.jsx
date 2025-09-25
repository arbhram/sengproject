import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Star, Award, Users, Heart, Phone, Mail, MapPin, X, User, GraduationCap, Briefcase, ChevronRight, Menu } from 'lucide-react';

const Homepage = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch doctors from backend
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/admin/doctors/public');
        if (response.ok) {
          const doctorsData = await response.json();
          setDoctors(doctorsData);
        } else {
          console.error('Failed to fetch doctors');
          // For demo purposes, use mock data if API fails
          setDoctors([
            {
              _id: '1',
              name: 'Dr. Sarah Johnson',
              specialty: 'Cardiology',
              qualification: 'MD, FACC',
              experience: 15,
              image: null
            },
            {
              _id: '2',
              name: 'Dr. Michael Chen',
              specialty: 'Pediatrics',
              qualification: 'MD, FAAP',
              experience: 12,
              image: null
            },
            {
              _id: '3',
              name: 'Dr. Emily Rodriguez',
              specialty: 'Dermatology',
              qualification: 'MD, FAAD',
              experience: 8,
              image: null
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
        // For demo purposes, use mock data if API fails
        setDoctors([
          {
            _id: '1',
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiology',
            qualification: 'MD, FACC',
            experience: 15,
            image: null
          },
          {
            _id: '2',
            name: 'Dr. Michael Chen',
            specialty: 'Pediatrics',
            qualification: 'MD, FAAP',
            experience: 12,
            image: null
          },
          {
            _id: '3',
            name: 'Dr. Emily Rodriguez',
            specialty: 'Dermatology',
            qualification: 'MD, FAAD',
            experience: 8,
            image: null
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleBookNow = () => {
    navigate('/register');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  const openDoctorModal = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const closeDoctorModal = () => {
    setSelectedDoctor(null);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-blue-600 rounded-full p-2 mr-3">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Pakenham Hospital</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-10">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</button>
              <button onClick={() => scrollToSection('doctors')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Doctors</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</button>
            </nav>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogin}
                className="hidden md:block text-blue-600 hover:text-blue-800 transition-colors font-medium"
              >
                Login
              </button>
              <button
                onClick={handleRegister}
                className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium"
              >
                Register
              </button>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white py-4 px-4 border-t">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">About</button>
              <button onClick={() => scrollToSection('doctors')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Doctors</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Contact</button>
              <div className="flex space-x-4 pt-4 border-t">
                <button
                  onClick={handleLogin}
                  className="flex-1 text-blue-600 border border-blue-600 py-2 rounded-full transition-colors font-medium"
                >
                  Login
                </button>
                <button
                  onClick={handleRegister}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700 transition-colors font-medium"
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-blue-50 to-indigo-50 pt-16 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Your Health is Our <span className="text-blue-600">Priority</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Experience exceptional healthcare with our team of specialists dedicated to your well-being.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBookNow}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  Book Appointment <ChevronRight className="ml-2 h-5 w-5" />
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Our Services
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-blue-600 rounded-full w-80 h-80 absolute -top-10 -right-10 opacity-10"></div>
              <div className="bg-blue-400 rounded-full w-64 h-64 absolute bottom-0 left-0 opacity-20"></div>
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1032&q=80" 
                  alt="Doctor with patient" 
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10K+', label: 'Patients Treated' },
              { number: '50+', label: 'Expert Doctors' },
              { number: '15+', label: 'Years Experience' },
              { number: '24/7', label: 'Emergency Care' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We combine cutting-edge technology with compassionate care to deliver exceptional health services.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Users className="h-12 w-12 text-blue-600" />, 
                title: 'Expert Team', 
                description: 'Board-certified physicians with specialized training and years of experience.',
                color: 'bg-blue-50'
              },
              { 
                icon: <Award className="h-12 w-12 text-blue-600" />, 
                title: 'Quality Care', 
                description: 'State-of-the-art facilities with the latest medical technology and equipment.',
                color: 'bg-indigo-50'
              },
              { 
                icon: <Clock className="h-12 w-12 text-blue-600" />, 
                title: '24/7 Support', 
                description: 'Round-the-clock emergency services and continuous patient support.',
                color: 'bg-purple-50'
              }
            ].map((feature, index) => (
              <div key={index} className={`${feature.color} p-8 rounded-2xl flex flex-col items-center text-center`}>
                <div className="mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Specialists
            </h2>
            <p className="text-lg text-gray-600">
              Meet our team of dedicated healthcare professionals committed to your well-being.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading our medical team...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <div key={doctor._id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative h-64 overflow-hidden">
                    {doctor.image ? (
                      <img 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                        <User className="h-20 w-20 text-blue-600" />
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 pt-16">
                      <h4 className="text-xl font-semibold text-white">{doctor.name}</h4>
                      <p className="text-blue-300 font-medium">{doctor.specialty}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">4.8 (125 reviews)</span>
                    </div>
                    <button
                      onClick={() => openDoctorModal(doctor)}
                      className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
                    >
                      View Profile <ChevronRight className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && doctors.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600">No doctors available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare services tailored to meet your individual needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'General Medicine', icon: '🩺', color: 'bg-blue-100' },
              { name: 'Cardiology', icon: '❤️', color: 'bg-red-100' },
              { name: 'Pediatrics', icon: '👶', color: 'bg-green-100' },
              { name: 'Orthopedics', icon: '🦴', color: 'bg-purple-100' },
              { name: 'Dermatology', icon: '🔬', color: 'bg-yellow-100' },
              { name: 'Neurology', icon: '🧠', color: 'bg-indigo-100' },
              { name: 'Emergency Care', icon: '🚑', color: 'bg-orange-100' },
              { name: 'Laboratory', icon: '🧪', color: 'bg-pink-100' }
            ].map((service, index) => (
              <div key={index} className={`${service.color} p-6 rounded-2xl text-center hover:shadow-lg transition-all cursor-pointer`}>
                <div className="text-3xl mb-4">{service.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{service.name}</h4>
                <p className="text-gray-600 text-sm">Professional care</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to take control of your health?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Schedule your appointment today and experience healthcare that puts you first.
          </p>
          <button
            onClick={handleBookNow}
            className="bg-white text-blue-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Book an Appointment
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600">We're here to answer your questions and provide support.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Phone className="h-8 w-8 text-blue-600" />, title: 'Phone', details: '+61 0450000000' },
              { icon: <Mail className="h-8 w-8 text-blue-600" />, title: 'Email', details: 'info@pakenham.com' },
              { icon: <MapPin className="h-8 w-8 text-blue-600" />, title: 'Address', details: 'Sydney , Austrlia' }
            ].map((contact, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                  {contact.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-3">{contact.title}</h4>
                <p className="text-gray-600">{contact.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-6 md:mb-0">
              <div className="bg-blue-600 rounded-full p-2 mr-3">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-semibold">Pakenham Hospital</span>
            </div>
            <div className="flex space-x-6 mb-6 md:mb-0">
              <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors">About</button>
              <button onClick={() => scrollToSection('doctors')} className="text-gray-400 hover:text-white transition-colors">Doctors</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors">Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors">Contact</button>
            </div>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Pakenham Hospital. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Doctor Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <h3 className="text-2xl font-bold text-gray-900">Doctor Profile</h3>
              <button
                onClick={closeDoctorModal}
                className="text-gray-400 hover:text-gray-600 transition-colors rounded-full p-1 hover:bg-gray-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  {selectedDoctor.image ? (
                    <img 
                      src={selectedDoctor.image} 
                      alt={selectedDoctor.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto md:mx-0"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto md:mx-0">
                      <User className="h-16 w-16 text-blue-600" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{selectedDoctor.name}</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-center md:justify-start">
                      <Award className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-blue-600 font-medium">{selectedDoctor.specialty}</span>
                    </div>
                    
                    {selectedDoctor.qualification && (
                      <div className="flex items-center justify-center md:justify-start">
                        <GraduationCap className="h-5 w-5 text-gray-600 mr-2" />
                        <span className="text-gray-700">{selectedDoctor.qualification}</span>
                      </div>
                    )}
                    
                    {selectedDoctor.experience && (
                      <div className="flex items-center justify-center md:justify-start">
                        <Briefcase className="h-5 w-5 text-gray-600 mr-2" />
                        <span className="text-gray-700">{selectedDoctor.experience} years of experience</span>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-center md:justify-start">
                      <Star className="h-5 w-5 text-yellow-400 fill-current mr-2" />
                      <span className="text-gray-700">4.8/5 (125 reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t">
                <h5 className="text-lg font-semibold mb-4">About</h5>
                <p className="text-gray-600 mb-6">
                  Dr. {selectedDoctor.name} is a dedicated {selectedDoctor.specialty ? selectedDoctor.specialty.toLowerCase() : 'medical'} specialist 
                  with extensive experience in providing comprehensive healthcare services. 
                  {selectedDoctor.experience && ` With ${selectedDoctor.experience} years of experience, `}
                  they are committed to delivering personalized care and treatment plans for each patient.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleBookNow}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-full hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Book Appointment
                  </button>
                  <button
                    onClick={closeDoctorModal}
                    className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-full hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homepage;