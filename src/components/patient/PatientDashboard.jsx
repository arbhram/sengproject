

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  User, 
  MessageCircle, 
  Clock, 
  Plus, 
  X, 
  ChevronRight, 
  Stethoscope, 
  Calendar as CalendarIcon, 
  Clock as ClockIcon, 
  MapPin,
  AlertCircle,
  RefreshCw,
  FileText,
  Heart,
  Pill,
  Activity,
  Edit3,
  Shield,
  Bell,
  Search,
  Filter,
  Download,
  Eye
} from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import AttendanceStats from '../../components/attendance/AttendanceStat';
import ChatBot from './ChatBot';
import axios from 'axios';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);
  const [showPatientDetails, setShowPatientDetails] = useState(false);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [attendanceStats, setAttendanceStats] = useState({
    total: 0,
    present: 0,
    late: 0,
    absent: 0,
    attendanceRate: 100
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [patientData, setPatientData] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Color scheme
  const primaryColor = '#7286D3';
  const lightPrimary = 'rgba(114, 134, 211, 0.1)';
  const mediumPrimary = 'rgba(114, 134, 211, 0.2)';

  useEffect(() => {
    fetchAppointments();
    fetchAttendanceStats();
    fetchPatientData();
  }, []);

  const fetchPatientData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      // Mock patient data - replace with actual API call
      setPatientData({
        id: user.id,
        name: user.name || 'John Doe',
        email: user.email || 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        dateOfBirth: '1985-03-15',
        gender: 'Male',
        bloodType: 'O+',
        allergies: ['Penicillin', 'Peanuts'],
        conditions: ['Hypertension', 'Asthma'],
        medications: ['Lisinopril 10mg', 'Albuterol Inhaler'],
        emergencyContact: {
          name: 'Jane Doe',
          relationship: 'Spouse',
          phone: '+1 (555) 987-6543'
        },
        lastCheckup: '2024-01-15',
        nextAppointment: '2024-03-20'
      });
    } catch (error) {
      console.error('Error fetching patient data:', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      setRefreshing(true);
      
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      // API call implementation remains the same as your original
      const response = await axios.get('/appointment', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      const appointmentsData = response.data.appointments || response.data || [];
      setAppointments(appointmentsData);
      
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchAttendanceStats = async () => {
    // Your existing implementation
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAppointments();
    await fetchAttendanceStats();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return `bg-[${primaryColor}]/20 text-[${primaryColor}] border border-[${primaryColor}]/30`;
      case 'completed': return 'bg-green-100 text-green-800 border border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-200';
      case 'confirmed': return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const filteredAppointments = appointments.filter(app => {
    const matchesTab = activeTab === 'upcoming' ? ['scheduled', 'confirmed'].includes(app.status) :
                      activeTab === 'past' ? app.status === 'completed' :
                      activeTab === 'cancelled' ? app.status === 'cancelled' : true;
    
    const matchesSearch = app.doctor?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.doctor?.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.reason?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesTab && matchesSearch;
  });

  const PatientDetailsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Medical Records & Profile</h2>
          <button onClick={() => setShowPatientDetails(false)} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[70vh] p-6">
          {patientData ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#7286D3] to-[#8EA7E9] rounded-xl p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{patientData.name}</h3>
                      <p className="text-blue-100">Patient ID: #{patientData.id}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-full">
                      <User className="h-6 w-6" />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Personal Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date of Birth:</span>
                      <span className="font-medium">{patientData.dateOfBirth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-medium">{patientData.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Blood Type:</span>
                      <span className="font-medium">{patientData.bloodType}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Emergency Contact
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{patientData.emergencyContact.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Relationship:</span>
                      <span className="font-medium">{patientData.emergencyContact.relationship}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{patientData.emergencyContact.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div className="space-y-6">
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-700 mb-3 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Allergies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {patientData.allergies.map((allergy, index) => (
                      <span key={index} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                        {allergy}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-700 mb-3 flex items-center">
                    <Activity className="h-4 w-4 mr-2" />
                    Medical Conditions
                  </h4>
                  <div className="space-y-2">
                    {patientData.conditions.map((condition, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {condition}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-700 mb-3 flex items-center">
                    <Pill className="h-4 w-4 mr-2" />
                    Current Medications
                  </h4>
                  <div className="space-y-2">
                    {patientData.medications.map((medication, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span>{medication}</span>
                        <span className="text-green-600 text-xs">Daily</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-700 mb-3 flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Recent Activity
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Checkup:</span>
                      <span className="font-medium">{patientData.lastCheckup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Next Appointment:</span>
                      <span className="font-medium text-[#7286D3]">{patientData.nextAppointment}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">Loading patient data...</div>
          )}
        </div>
        
        <div className="border-t p-6 bg-gray-50">
          <div className="flex justify-end space-x-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2 inline" />
              Export Records
            </button>
            <button className="px-4 py-2 bg-[#7286D3] text-white rounded-lg hover:bg-[#6378c2]">
              <Edit3 className="h-4 w-4 mr-2 inline" />
              Update Information
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AppointmentCard = ({ appointment: appt }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#7286D3] hover:shadow-lg transition-all duration-300 group">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between">
        <div className="flex-1 mb-4 lg:mb-0">
          <div className="flex items-start">
            <div className={`bg-[${primaryColor}]/10 p-3 rounded-xl mr-4 flex-shrink-0 group-hover:bg-[${primaryColor}]/20 transition-colors`}>
              <Stethoscope className="h-6 w-6 text-[#7286D3]" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h4 className="font-semibold text-gray-800 text-lg">
                  Dr. {appt.doctor?.name || 'Medical Professional'}
                </h4>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appt.status)}`}>
                  {appt.status?.charAt(0).toUpperCase() + appt.status?.slice(1)}
                </span>
              </div>
              
              <p className="text-gray-600 mb-3">
                {appt.doctor?.specialization || 'General Practitioner'}
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <CalendarIcon className="h-4 w-4 mr-2 text-gray-400" />
                  {new Date(appt.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-2 text-gray-400" />
                  {appt.timeSlot}
                </div>
              </div>
              
              {appt.reason && (
                <p className="text-sm text-gray-500 mt-3">
                  <span className="font-medium">Reason:</span> {appt.reason}
                </p>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="text-[#7286D3] hover:text-[#6378c2] font-medium text-sm inline-flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            View
          </button>
          {appt.status === 'scheduled' && (
            <button className="text-red-600 hover:text-red-800 text-sm">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 pb-12">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Health Dashboard</h1>
              <p className="text-gray-600 mt-2">Welcome back! Here's your health overview</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowPatientDetails(true)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FileText className="h-4 w-4 mr-2" />
                Medical Records
              </button>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => setShowAppointmentForm(true)}
                className="flex items-center px-4 py-2 bg-[#7286D3] border border-transparent rounded-xl text-white hover:bg-[#6378c2] transition-colors shadow-lg shadow-[#7286D3]/25"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
                <p className="text-sm text-gray-600">Total Appointments</p>
              </div>
              <div className="bg-[#7286D3]/10 p-3 rounded-xl">
                <Calendar className="h-6 w-6 text-[#7286D3]" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {appointments.filter(a => ['scheduled', 'confirmed'].includes(a.status)).length}
                </p>
                <p className="text-sm text-gray-600">Upcoming</p>
              </div>
              <div className="bg-green-100 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{attendanceStats.attendanceRate}%</p>
                <p className="text-sm text-gray-600">Attendance Rate</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-xl">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600">Active Medications</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-xl">
                <Pill className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-800 mb-4 text-lg">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowAppointmentForm(true)}
                  className="flex items-center w-full p-4 rounded-xl border border-gray-200 hover:border-[#7286D3] hover:bg-[#7286D3]/5 transition-all duration-200 group"
                >
                  <div className="bg-[#7286D3]/10 p-3 rounded-lg mr-4 group-hover:bg-[#7286D3]/20">
                    <Calendar className="h-5 w-5 text-[#7286D3]" />
                  </div>
                  <div className="text-left">
                    <span className="text-gray-700 font-medium block">Book Appointment</span>
                    <span className="text-gray-500 text-sm">Schedule a new visit</span>
                  </div>
                </button>
                
                <button 
                  onClick={() => setShowPatientDetails(true)}
                  className="flex items-center w-full p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
                >
                  <div className="bg-blue-100 p-3 rounded-lg mr-4 group-hover:bg-blue-200">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <span className="text-gray-700 font-medium block">View Records</span>
                    <span className="text-gray-500 text-sm">Medical history</span>
                  </div>
                </button>
                
                <button 
                  onClick={() => setShowChatBot(true)}
                  className="flex items-center w-full p-4 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-200 group"
                >
                  <div className="bg-green-100 p-3 rounded-lg mr-4 group-hover:bg-green-200">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <span className="text-gray-700 font-medium block">Health Assistant</span>
                    <span className="text-gray-500 text-sm">Get support</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Health Tips */}
            <div className="bg-gradient-to-br from-[#7286D3] to-[#8EA7E9] rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-3 text-lg">Health Tip</h3>
              <p className="text-blue-100 text-sm mb-4">
                Remember to drink at least 8 glasses of water daily and maintain regular exercise for optimal health.
              </p>
              <div className="flex items-center text-blue-200 text-xs">
                <Heart className="h-3 w-3 mr-1" />
                Your Health Matters
              </div>
            </div>
          </div>

          {/* Appointments Section */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                  <h2 className="text-xl font-semibold text-gray-800">My Appointments</h2>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search appointments..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:border-[#7286D3]"
                      />
                    </div>
                    
                    <div className="flex bg-gray-100 rounded-lg p-1">
                      {['upcoming', 'past', 'cancelled'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 py-2 text-sm rounded-md transition-colors capitalize ${
                            activeTab === tab 
                              ? 'bg-white text-[#7286D3] shadow-sm font-medium' 
                              : 'text-gray-600 hover:text-gray-800'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {loading ? (
                  <div className="text-center py-12">
                    <RefreshCw className="h-8 w-8 animate-spin text-[#7286D3] mx-auto mb-3" />
                    <p className="text-gray-600">Loading appointments...</p>
                  </div>
                ) : filteredAppointments.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">No appointments found</h3>
                    <p className="text-gray-500 mb-6">Try adjusting your search or book a new appointment.</p>
                    <button
                      onClick={() => setShowAppointmentForm(true)}
                      className="bg-[#7286D3] text-white px-6 py-2 rounded-lg hover:bg-[#6378c2] transition-colors"
                    >
                      Book Appointment
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAppointments.map((appt) => (
                      <AppointmentCard key={appt._id} appointment={appt} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAppointmentForm && (
        <AppointmentForm
          onClose={() => setShowAppointmentForm(false)}
          onSuccess={() => {
            setShowAppointmentForm(false);
            fetchAppointments();
          }}
        />
      )}

      {showChatBot && (
        <ChatBot onClose={() => setShowChatBot(false)} />
      )}

      {showPatientDetails && <PatientDetailsModal />}
    </div>
  );
};

export default PatientDashboard;