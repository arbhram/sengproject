import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReceptionistDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [waitingPatients, setWaitingPatients] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    pendingApprovals: 0,
    waitlistPatients: 0,
    totalAppointments: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  
  // New state for calendar filtering
  const [dateFilter, setDateFilter] = useState('');
  const [dateRangeFilter, setDateRangeFilter] = useState({
    startDate: '',
    endDate: ''
  });
  const [filterType, setFilterType] = useState('single'); // 'single' or 'range'

  // Fetch all appointments
  // Fetch all appointments
const fetchAllAppointments = async () => {
  try {
    setError('');
    const response = await axios.get('/appointment');
    
    console.log('All appointments response:', response.data);
    
    // Fix the data structure access
    let appointmentsData = [];
    
    if (response.data.success) {
      // Check different possible structures
      if (response.data.appointments) {
        appointmentsData = response.data.appointments;
      } else if (response.data.data && response.data.data.appointments) {
        appointmentsData = response.data.data.appointments;
      } else if (response.data.data) {
        appointmentsData = response.data.data;
      }
    }
    
    console.log('Extracted appointments:', appointmentsData);
    
    setAllAppointments(appointmentsData);
    
    // Calculate stats
    const today = new Date().toISOString().split('T')[0];
    const todayApps = appointmentsData.filter(appt => 
      appt.date && appt.date.split('T')[0] === today
    );
    
    const waitingApps = appointmentsData.filter(appt => 
      appt.status === 'waiting' || appt.status === 'confirmed'
    );

    setStats({
      todayAppointments: todayApps.length,
      pendingApprovals: appointmentsData.filter(appt => appt.status === 'scheduled').length,
      waitlistPatients: waitingApps.length,
      totalAppointments: appointmentsData.length
    });

    // Extract unique doctors from appointments
    const uniqueDoctors = [];
    appointmentsData.forEach(appt => {
      if (appt.doctor && appt.doctor._id) {
        const exists = uniqueDoctors.find(d => d._id === appt.doctor._id);
        if (!exists) {
          uniqueDoctors.push(appt.doctor);
        }
      }
    });
    setDoctors(uniqueDoctors);
    
  } catch (error) {
    console.error('Error fetching appointments:', error);
    setError('Failed to fetch appointments');
    setAllAppointments([]);
    setStats({
      todayAppointments: 0,
      pendingApprovals: 0,
      waitlistPatients: 0,
      totalAppointments: 0
    });
    setDoctors([]);
  }
};

  // Fetch doctors separately
  const fetchDoctors = async () => {
    try {
      const response = await axios.get('/appointment/doctors');
      if (response.data) {
        setDoctors(response.data);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  // Generate token
  const generateToken = async (appointmentId) => {
    try {
      const token = Math.floor(1000 + Math.random() * 9000);
      
      const response = await axios.put(`/appointment/${appointmentId}`, {
        token: token.toString(),
        status: 'waiting'
      });

      if (response.data) {
        alert(`Token generated: ${token}`);
        await fetchAllAppointments();
      }
    } catch (error) {
      console.error('Error generating token:', error);
      alert('Error generating token: ' + (error.response?.data?.message || error.message));
    }
  };

  // Update appointment status
  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      const response = await axios.put(`/appointment/${appointmentId}`, { status });

      if (response.data) {
        await fetchAllAppointments();
        alert(`Appointment status updated to ${status}`);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status: ' + (error.response?.data?.message || error.message));
    }
  };

  // Cancel appointment
  const cancelAppointment = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        const response = await axios.delete(`/appointment/${appointmentId}`);

        if (response.data) {
          await fetchAllAppointments();
          alert('Appointment cancelled successfully');
        }
      } catch (error) {
        console.error('Error cancelling appointment:', error);
        alert('Error cancelling appointment: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  // Check-in appointment
  const checkInAppointment = async (appointmentId) => {
    try {
      const response = await axios.post('/appointment/checkin', {
        appointmentId: appointmentId
      });

      if (response.data) {
        await fetchAllAppointments();
        alert('Patient checked in successfully');
      }
    } catch (error) {
      console.error('Error checking in:', error);
      alert('Error checking in: ' + (error.response?.data?.message || error.message));
    }
  };

  // View appointment details
  const viewAppointmentDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setShowAppointmentModal(true);
  };

  // Filter appointments by date
  const filterAppointmentsByDate = (appointments, date) => {
    if (!date) return appointments;
    
    return appointments.filter(appt => {
      if (!appt.date) return false;
      const appointmentDate = new Date(appt.date).toISOString().split('T')[0];
      return appointmentDate === date;
    });
  };

  // Filter appointments by date range
  const filterAppointmentsByDateRange = (appointments, startDate, endDate) => {
    if (!startDate || !endDate) return appointments;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return appointments.filter(appt => {
      if (!appt.date) return false;
      const appointmentDate = new Date(appt.date);
      return appointmentDate >= start && appointmentDate <= end;
    });
  };

  // Enhanced filter and search functions
  const getFilteredAppointments = () => {
    let filtered = [];
    
    // Base filtering by tab
    switch (activeTab) {
      case 'today':
        const today = new Date().toISOString().split('T')[0];
        filtered = allAppointments.filter(appt => 
          appt.date && appt.date.split('T')[0] === today
        );
        break;
      case 'waiting':
        filtered = allAppointments.filter(appt => 
          appt.status === 'waiting' || appt.status === 'confirmed'
        );
        break;
      case 'all':
        filtered = [...allAppointments];
        break;
      default:
        filtered = [...allAppointments];
    }

    // Apply calendar filtering
    if (filterType === 'single' && dateFilter) {
      filtered = filterAppointmentsByDate(filtered, dateFilter);
    } else if (filterType === 'range' && dateRangeFilter.startDate && dateRangeFilter.endDate) {
      filtered = filterAppointmentsByDateRange(
        filtered, 
        dateRangeFilter.startDate, 
        dateRangeFilter.endDate
      );
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(appointment => 
        appointment.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.patient?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.patient?.phone?.includes(searchTerm)
      );
    }

    // Apply doctor filter
    if (doctorFilter) {
      filtered = filtered.filter(appointment => 
        appointment.doctor?._id === doctorFilter
      );
    }

    // Apply status filter
    if (statusFilter) {
      filtered = filtered.filter(appointment => 
        appointment.status === statusFilter
      );
    }

    return filtered;
  };

  // Get unique statuses for filter
  const getUniqueStatuses = () => {
    const statuses = allAppointments.map(app => app.status).filter(Boolean);
    return [...new Set(statuses)];
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSearchTerm('');
    setDoctorFilter('');
    setStatusFilter('');
    setDateFilter('');
    setDateRangeFilter({ startDate: '', endDate: '' });
  };

  // Set today's date as default for single date filter
  const setTodayDate = () => {
    setDateFilter(new Date().toISOString().split('T')[0]);
  };

  // Set current week for date range
  const setCurrentWeek = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + (6 - today.getDay()));
    
    setDateRangeFilter({
      startDate: startOfWeek.toISOString().split('T')[0],
      endDate: endOfWeek.toISOString().split('T')[0]
    });
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([fetchAllAppointments(), fetchDoctors()]);
      } catch (error) {
        console.error('Error loading data:', error);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredAppointments = getFilteredAppointments();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Receptionist Dashboard</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div 
          className={`bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 cursor-pointer ${
            activeTab === 'today' ? 'ring-2 ring-blue-300' : ''
          }`}
          onClick={() => setActiveTab('today')}
        >
          <h3 className="text-lg font-semibold text-gray-700">Today's Appointments</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.todayAppointments}</p>
        </div>
        
        <div 
          className={`bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 cursor-pointer ${
            activeTab === 'waiting' ? 'ring-2 ring-green-300' : ''
          }`}
          onClick={() => setActiveTab('waiting')}
        >
          <h3 className="text-lg font-semibold text-gray-700">Waiting Patients</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.waitlistPatients}</p>
        </div>
        
        <div 
          className={`bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 cursor-pointer ${
            activeTab === 'all' ? 'ring-2 ring-purple-300' : ''
          }`}
          onClick={() => setActiveTab('all')}
        >
          <h3 className="text-lg font-semibold text-gray-700">Total Appointments</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.totalAppointments}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="text-lg font-semibold text-gray-700">Pending Approvals</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.pendingApprovals}</p>
        </div>
      </div>

      {/* Calendar Filter Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Calendar Filter</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="single">Single Date</option>
              <option value="range">Date Range</option>
            </select>
          </div>

          {filterType === 'single' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
              <div className="flex space-x-2">
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={setTodayDate}
                  className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 whitespace-nowrap"
                >
                  Today
                </button>
              </div>
            </div>
          ) : (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <div className="flex space-x-2">
                <input
                  type="date"
                  value={dateRangeFilter.startDate}
                  onChange={(e) => setDateRangeFilter(prev => ({...prev, startDate: e.target.value}))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="self-center">to</span>
                <input
                  type="date"
                  value={dateRangeFilter.endDate}
                  onChange={(e) => setDateRangeFilter(prev => ({...prev, endDate: e.target.value}))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={setCurrentWeek}
                  className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 whitespace-nowrap"
                >
                  This Week
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Patients</label>
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Doctor</label>
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Doctors</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  Dr. {doctor.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              {getUniqueStatuses().map((status, index) => (
                <option key={index} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end space-x-2">
            <button
              onClick={clearAllFilters}
              className="w-full bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition duration-150"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">
            {activeTab === 'today' && "Today's Appointments"}
            {activeTab === 'waiting' && "Waiting Patients"}
            {activeTab === 'all' && "All Appointments"}
            <span className="ml-2 text-sm text-gray-500">({filteredAppointments.length} found)</span>
          </h3>
          <div className="flex space-x-2">
            <button 
              onClick={fetchAllAppointments}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
            >
              Refresh
            </button>
          </div>
        </div>
        
        {/* Display active filters */}
        {(dateFilter || dateRangeFilter.startDate || searchTerm || doctorFilter || statusFilter) && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-blue-800">Active Filters: </span>
            {dateFilter && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">
                Date: {new Date(dateFilter).toLocaleDateString()}
              </span>
            )}
            {dateRangeFilter.startDate && dateRangeFilter.endDate && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">
                Range: {new Date(dateRangeFilter.startDate).toLocaleDateString()} - {new Date(dateRangeFilter.endDate).toLocaleDateString()}
              </span>
            )}
            {searchTerm && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">
                Search: {searchTerm}
              </span>
            )}
            {doctorFilter && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">
                Doctor: {doctors.find(d => d._id === doctorFilter)?.name || 'Selected'}
              </span>
            )}
            {statusFilter && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">
                Status: {statusFilter}
              </span>
            )}
          </div>
        )}
        
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredAppointments.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              {activeTab === 'today' && "No appointments today"}
              {activeTab === 'waiting' && "No patients waiting"}
              {activeTab === 'all' && "No appointments found"}
            </p>
          ) : (
            filteredAppointments.map((appointment) => (
              <div key={appointment._id} className="border rounded-lg p-4 hover:shadow-md transition duration-150">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 
                          className="font-semibold text-lg cursor-pointer hover:text-blue-600"
                          onClick={() => viewAppointmentDetails(appointment)}
                        >
                          {appointment.patient?.name || 'Unknown Patient'}
                        </h4>
                        <p className="text-sm text-gray-600">Dr. {appointment.doctor?.name || 'Unknown Doctor'}</p>
                        <p className="text-sm text-gray-600">
                          {appointment.date ? new Date(appointment.date).toLocaleDateString() : 'Date not set'} • 
                          {appointment.time ? new Date(`2000-01-01T${appointment.time}`).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Time not set'}
                        </p>
                        {appointment.patient && (
                          <p className="text-xs text-gray-500 mt-1">
                            {appointment.patient.phone} • {appointment.patient.email}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          appointment.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' :
                          appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                          appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {appointment.status}
                        </span>
                        {appointment.token && (
                          <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                            Token: {appointment.token}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button
                        onClick={() => viewAppointmentDetails(appointment)}
                        className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                      >
                        View Details
                      </button>
                      
                      {!appointment.token && appointment.status === 'confirmed' && (
                        <button
                          onClick={() => generateToken(appointment._id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                          Generate Token
                        </button>
                      )}
                      
                      {appointment.status === 'confirmed' && (
                        <button
                          onClick={() => checkInAppointment(appointment._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                        >
                          Check In
                        </button>
                      )}
                      
                      {appointment.status === 'waiting' && (
                        <button
                          onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                        >
                          Mark Completed
                        </button>
                      )}
                      
                      {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
                        <button
                          onClick={() => cancelAppointment(appointment._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                        >
                          Cancel
                        </button>
                      )}
                      
                      {appointment.status === 'scheduled' && (
                        <button
                          onClick={() => updateAppointmentStatus(appointment._id, 'confirmed')}
                          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                        >
                          Confirm
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {showAppointmentModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Appointment Details</h3>
                <button
                  onClick={() => setShowAppointmentModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Patient Information</h4>
                  <div className="space-y-2">
                    <p><strong>Name:</strong> {selectedAppointment.patient?.name || 'N/A'}</p>
                    <p><strong>Email:</strong> {selectedAppointment.patient?.email || 'N/A'}</p>
                    <p><strong>Phone:</strong> {selectedAppointment.patient?.phone || 'N/A'}</p>
                    <p><strong>Address:</strong> {selectedAppointment.patient?.address || 'N/A'}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Appointment Information</h4>
                  <div className="space-y-2">
                    <p><strong>Doctor:</strong> Dr. {selectedAppointment.doctor?.name || 'N/A'}</p>
                    <p><strong>Specialization:</strong> {selectedAppointment.doctor?.specialization || 'N/A'}</p>
                    <p><strong>Date:</strong> {selectedAppointment.date ? new Date(selectedAppointment.date).toLocaleDateString() : 'N/A'}</p>
                    <p><strong>Time:</strong> {selectedAppointment.time ? new Date(`2000-01-01T${selectedAppointment.time}`).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'N/A'}</p>
                    <p><strong>Status:</strong> 
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                        selectedAppointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        selectedAppointment.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' :
                        selectedAppointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        selectedAppointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedAppointment.status}
                      </span>
                    </p>
                    {selectedAppointment.token && (
                      <p><strong>Token:</strong> {selectedAppointment.token}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowAppointmentModal(false)}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  Close
                </button>
                {selectedAppointment.status !== 'cancelled' && selectedAppointment.status !== 'completed' && (
                  <button
                    onClick={() => {
                      cancelAppointment(selectedAppointment._id);
                      setShowAppointmentModal(false);
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Cancel Appointment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceptionistDashboard;