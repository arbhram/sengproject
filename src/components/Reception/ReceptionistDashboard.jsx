import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReceptionistDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [waitingPatients, setWaitingPatients] = useState([]);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    pendingApprovals: 0,
    waitlistPatients: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const fetchTodayAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/receptionist/appointments/today', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setAppointments(response.data.appointments);
        setStats(prev => ({
          ...prev,
          todayAppointments: response.data.appointments.length
        }));
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchWaitingPatients = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/receptionist/waiting-patients', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setWaitingPatients(response.data.patients);
        setStats(prev => ({
          ...prev,
          waitlistPatients: response.data.patients.length
        }));
      }
    } catch (error) {
      console.error('Error fetching waiting patients:', error);
    }
  };

  const generateToken = async (appointmentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `/receptionist/generate-token/${appointmentId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        alert(`Token generated: ${response.data.token}`);
        fetchTodayAppointments();
        fetchWaitingPatients();
      }
    } catch (error) {
      console.error('Error generating token:', error);
      alert('Error generating token');
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `/receptionist/appointments/${appointmentId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        fetchTodayAppointments();
        fetchWaitingPatients();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTodayAppointments(), fetchWaitingPatients()]);
      setLoading(false);
    };

    loadData();
    // Refresh data every 30 seconds
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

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
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 className="text-lg font-semibold text-gray-700">Today's Appointments</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.todayAppointments}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-gray-700">Pending Approvals</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.pendingApprovals}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 className="text-lg font-semibold text-gray-700">Waitlist Patients</h3>
          <p className="text-3xl font-bold text-gray-900">{stats.waitlistPatients}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Today's Appointments</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {appointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No appointments today</p>
            ) : (
              appointments.map((appointment) => (
                <div key={appointment._id} className="border rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold">{appointment.patient?.name}</h4>
                      <p className="text-sm text-gray-600">Dr. {appointment.doctor?.name}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(appointment.time).toLocaleTimeString()}
                      </p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' :
                        appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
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
                    <div className="flex flex-col space-y-2">
                      {!appointment.token && appointment.status === 'confirmed' && (
                        <button
                          onClick={() => generateToken(appointment._id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                          Generate Token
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
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Waiting Patients */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Waiting Patients</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {waitingPatients.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No patients waiting</p>
            ) : (
              waitingPatients.map((patient) => (
                <div key={patient._id} className="border-l-4 border-yellow-500 pl-4 py-3 bg-yellow-50 rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{patient.patient?.name}</p>
                      <p className="text-sm text-gray-600">Dr. {patient.doctor?.name}</p>
                      <p className="text-sm text-gray-600">
                        Token: <span className="font-bold">{patient.token}</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Checked in: {new Date(patient.checkInTime).toLocaleTimeString()}
                      </p>
                    </div>
                    <button
                      onClick={() => updateAppointmentStatus(patient._id, 'completed')}
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                    >
                      Mark Done
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-100 text-blue-700 px-4 py-3 rounded-md hover:bg-blue-200 transition duration-150">
            Schedule New Appointment
          </button>
          <button className="bg-green-100 text-green-700 px-4 py-3 rounded-md hover:bg-green-200 transition duration-150">
            Manage Patient Records
          </button>
          <button className="bg-purple-100 text-purple-700 px-4 py-3 rounded-md hover:bg-purple-200 transition duration-150">
            View All Appointments
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;