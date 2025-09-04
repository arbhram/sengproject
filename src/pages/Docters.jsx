import React, { useState, useEffect } from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/SideBar';
import DoctorCard from '../components/dashboard/DoctorCard';
import AppointmentForm from '../components/forms/AppointmentForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiSearch } from 'react-icons/fi';
import api from '../utils/api';

const Doctors = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get('http://localhost:3001/appointments/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Our Medical Specialists</h1>
              <p className="text-gray-500">Find and book appointments with our qualified healthcare professionals</p>
              
              <div className="relative max-w-md mt-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search doctors by name or specialization..."
                  className="pl-10 w-full py-2.5 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {selectedDoctor && (
              <div className="mb-8 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <AppointmentForm
                  selectedDoctor={selectedDoctor}
                  onSuccess={() => setSelectedDoctor(null)}
                  onCancel={() => setSelectedDoctor(null)}
                />
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 bg-white rounded-xl shadow-sm">
                <LoadingSpinner size="large" />
                <p className="mt-4 text-gray-500">Loading doctors...</p>
              </div>
            ) : filteredDoctors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard
                    key={doctor._id}
                    doctor={doctor}
                    onBookAppointment={handleBookAppointment}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                <div className="mx-auto w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full mb-5">
                  <FiSearch className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No doctors found</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  {searchTerm ? 
                    `No doctors match your search for "${searchTerm}". Try a different search term.` : 
                    'There are currently no doctors available.'
                  }
                </p>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Doctors;