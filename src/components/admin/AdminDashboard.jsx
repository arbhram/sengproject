import React, { useState, useEffect } from 'react';
import { Users, UserPlus, Activity, Calendar, ChevronRight, BarChart3, Settings, UserCheck } from 'lucide-react';
import AddDoctorForm from './AddDoctorForm';
import ManageUsers from './ManageUsers';
import PatientManagementModal from '../admin/PatientManagementModal';


import axios from 'axios';
import PatientCheckInModal from './PatientCheckInModal';
import AddReceptionistModal from './AddReceptionistModal';



const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showManageUsers, setShowManageUsers] = useState(false);
  const [showPatientManagement, setShowPatientManagement] = useState(false);
  const [showPatientCheckIn, setShowPatientCheckIn] = useState(false);
  const [showAddReception, setShowAddReception] = useState(false);




  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await axios.get('/admin/stats');
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

 

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">System management and oversight</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-white shadow-sm hover:bg-gray-100 transition-colors">
              <Settings className="h-5 w-5 text-gray-600" />
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
              A
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-green-100">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.totalPatients || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Total Patients</h3>
            <p className="text-sm text-gray-500">Registered users</p>
            <div className="flex items-center mt-4 text-sm text-green-600">
              <BarChart3 className="h-4 w-4 ml-1" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-100">
                <UserPlus className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.totalDoctors || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Total Doctors</h3>
            <p className="text-sm text-gray-500">Medical staff</p>
            <div className="flex items-center mt-4 text-sm text-blue-600">
             
              <BarChart3 className="h-4 w-4 ml-1" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-purple-100">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.totalAppointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Total Appointments</h3>
            <p className="text-sm text-gray-500">All time</p>
            <div className="flex items-center mt-4 text-sm text-purple-600">
             
              <BarChart3 className="h-4 w-4 ml-1" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-orange-100">
                <Activity className="h-6 w-6 text-orange-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.todayAppointments || 0}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Today's Appointments</h3>
            <p className="text-sm text-gray-500">Active today</p>
            <div className="flex items-center mt-4 text-sm text-orange-600">
             
              <BarChart3 className="h-4 w-4 ml-1" />
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            onClick={() => setShowAddDoctor(true)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 text-left group hover:border-blue-300"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-blue-100 group-hover:bg-blue-200 transition-colors mr-4">
                <UserPlus className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Add New Doctor</h3>
                <p className="text-sm text-gray-500">Register new medical staff</p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </button>

          <button
            onClick={() => setShowManageUsers(true)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 text-left group hover:border-purple-300"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-purple-100 group-hover:bg-purple-200 transition-colors mr-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Manage Users</h3>
                <p className="text-sm text-gray-500">View and manage all users</p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>
          </button>
                 <button
  onClick={() => setShowPatientManagement(true)}
  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 text-left group hover:border-green-300"
>
  <div className="flex items-center">
    <div className="p-3 rounded-xl bg-green-100 group-hover:bg-green-200 transition-colors mr-4">
      <UserCheck className="h-6 w-6 text-green-600" />
    </div>
    <div className="flex-1">
      <h3 className="text-lg font-semibold text-gray-800 mb-1">View Patient</h3>
      <p className="text-sm text-gray-500">View All Patient</p>
    </div>
    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-green-600 transition-colors" />
  </div>
</button>
<button
            onClick={() => setShowPatientCheckIn(true)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 text-left group hover:border-purple-300"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-purple-100 group-hover:bg-purple-200 transition-colors mr-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">View Patient</h3>
                <p className="text-sm text-gray-500">View and manage all </p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>
          </button>
          <button
            onClick={() => setShowAddReception(true)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 text-left group hover:border-purple-300"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-purple-100 group-hover:bg-purple-200 transition-colors mr-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Add Receptionist</h3>
                <p className="text-sm text-gray-500">Add Reception </p>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>
          </button>
        </div>

        {/* System Overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">System Overview</h2>
            <button className="text-sm text-indigo-600 font-medium flex items-center">
              View detailed reports
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-green-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-green-600">{stats.totalPatients || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Patients</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.totalDoctors || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Doctors</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.totalAppointments || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Appointments</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.todayAppointments || 0}</div>
                <div className="text-sm text-gray-600 mt-1">Today</div>
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        {showAddDoctor && (
          <AddDoctorForm
            onClose={() => setShowAddDoctor(false)}
            onSuccess={() => {
              setShowAddDoctor(false);
              fetchStats();
            }}
          />
        )}

        {showManageUsers && (
          <ManageUsers onClose={() => setShowManageUsers(false)} />
        )}

 


{showPatientManagement && (
  <PatientManagementModal 
    isOpen={showPatientManagement} 
    onClose={() => setShowPatientManagement(false)} 
  />
)}
{showPatientCheckIn && (
  <PatientCheckInModal 
    isOpen={showPatientCheckIn} 
    onClose={() => setShowPatientCheckIn(false)} 
  />
)}
{showAddReception&& (
 <AddReceptionistModal 
    isOpen={showAddReception} 
    onClose={() => setShowAddReception(false)}
    onReceptionistAdded={(newReceptionist) => {
        // Add your logic here for what happens after successful addition
        console.log('New receptionist added:', newReceptionist);
        
        // Example: Refresh the receptionists list
        // fetchReceptionists(); // Uncomment if you have this function
        
        // Example: Show success message
        // setSuccessMessage('Receptionist added successfully!');
    }}
/>
)}

      </div>
    </div>
  );
};

export default AdminDashboard;