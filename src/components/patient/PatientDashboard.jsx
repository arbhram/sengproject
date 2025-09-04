import React, { useState, useEffect } from 'react';
import { Calendar, User, MessageCircle, Clock, Plus, X, ChevronRight, Stethoscope, Calendar as CalendarIcon, Clock as ClockIcon, MapPin } from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import AttendanceStats from '../../components/attendance/AttendanceStat';
import ChatBot from './ChatBot';
import axios from 'axios';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  const [activeTab, setActiveTab] = useState('upcoming');

  const [attendanceStats, setAttendanceStats] = useState({
    total: 0,
    present: 0,
    late: 0,
    absent: 0,
    attendanceRate: 100
  });

  useEffect(() => {
    fetchAppointments();
    fetchAttendanceStats();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await axios.get('/appointment');
      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchAttendanceStats = async () => {
    try {
      const { data } = await axios.get('/appointment/attendance-stats');
      setAttendanceStats(data);
    } catch (error) {
      console.error('Error fetching attendance stats:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled': return <ClockIcon className="h-4 w-4 mr-1" />;
      case 'completed': return <CalendarIcon className="h-4 w-4 mr-1" />;
      case 'cancelled': return <X className="h-4 w-4 mr-1" />;
      default: return <ClockIcon className="h-4 w-4 mr-1" />;
    }
  };

  // Filter appointments based on active tab
  const filteredAppointments = appointments.filter(app => {
    if (activeTab === 'upcoming') return app.status === 'scheduled';
    if (activeTab === 'past') return app.status === 'completed';
    if (activeTab === 'cancelled') return app.status === 'cancelled';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your health appointments and records</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowChatBot(true)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Support
              </button>
              <button
                onClick={() => setShowAppointmentForm(true)}
                className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-white hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5 mr-2" />
                New Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats and Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Welcome Card */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white">
              <h2 className="text-xl font-semibold mb-2">Welcome back!</h2>
              <p className="text-blue-100 mb-4">We're here to help you manage your health journey.</p>
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full p-3 mr-3">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium">Your next appointment</p>
                  <p className="text-sm text-blue-100">
                    {appointments.filter(a => a.status === 'scheduled').length > 0 
                      ? 'Coming up soon' 
                      : 'No upcoming appointments'}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-medium text-gray-700 mb-4">Appointment Overview</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-2xl font-bold text-blue-800">{appointments.length}</p>
                      <p className="text-xs text-blue-600 mt-1">Total</p>
                    </div>
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Calendar className="h-4 w-4 text-blue-800" />
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-2xl font-bold text-green-800">
                        {appointments.filter(a => a.status === 'scheduled').length}
                      </p>
                      <p className="text-xs text-green-600 mt-1">Upcoming</p>
                    </div>
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Clock className="h-4 w-4 text-green-800" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-medium text-gray-700 mb-4">Attendance History</h3>
              <AttendanceStats stats={attendanceStats} />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-medium text-gray-700 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowAppointmentForm(true)}
                  className="flex items-center w-full p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Book New Appointment</span>
                </button>
                <button 
                  onClick={() => setShowChatBot(true)}
                  className="flex items-center w-full p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="bg-green-100 p-2 rounded-lg mr-3">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">Chat with Health Assistant</span>
                </button>
                
              </div>
            </div>
          </div>

          {/* Right Column - Appointments */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex justify-between items-center p-6">
                  <h2 className="text-xl font-semibold text-gray-800">Your Appointments</h2>
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    {['upcoming', 'past', 'cancelled'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-1 text-sm rounded-md transition-colors ${activeTab === tab 
                          ? 'bg-white text-blue-600 shadow-sm' 
                          : 'text-gray-600 hover:text-gray-800'
                        }`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {filteredAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg mb-2">
                      {activeTab === 'upcoming' 
                        ? 'No upcoming appointments' 
                        : `No ${activeTab} appointments`
                      }
                    </p>
                    {activeTab === 'upcoming' && (
                      <button
                        onClick={() => setShowAppointmentForm(true)}
                        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                      >
                        Schedule an Appointment
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAppointments.map((appointment) => (
                      <div key={appointment._id} className="flex flex-col sm:flex-row items-start p-5 border border-gray-200 rounded-xl hover:border-blue-200 hover:shadow-sm transition-all">
                        <div className="flex-1 mb-4 sm:mb-0">
                          <div className="flex items-start">
                            <div className="bg-blue-100 p-3 rounded-lg mr-4">
                              <Stethoscope className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800">Dr. {appointment.doctor.name}</h4>
                              <p className="text-gray-600 text-sm mt-1">{appointment.doctor.profile?.specialization}</p>
                              <div className="flex flex-wrap gap-2 mt-3">
                                <div className="flex items-center text-sm text-gray-500">
                                  <CalendarIcon className="h-4 w-4 mr-1" />
                                  {new Date(appointment.date).toLocaleDateString()}
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                  <ClockIcon className="h-4 w-4 mr-1" />
                                  {appointment.time}
                                </div>
                                {appointment.location && (
                                  <div className="flex items-center text-sm text-gray-500">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    {appointment.location}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end w-full sm:w-auto">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                            {getStatusIcon(appointment.status)}
                            {appointment.status}
                          </span>
                          {appointment.status === 'scheduled' && (
                            <button className="mt-3 flex items-center text-blue-600 hover:text-blue-800 text-sm">
                              View details <ChevronRight className="h-4 w-4 ml-1" />
                            </button>
                          )}
                        </div>
                      </div>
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
    </div>
  );
};

export default PatientDashboard;