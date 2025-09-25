// import React, { useState, useEffect } from 'react';
// import PatientRecord from './PatientRecord';
// import { 
//   Users, 
//   Calendar, 
//   FileText, 
//   Clock, 
//   Plus, 
//   Search, 
//   Filter,
//   ChevronDown,
//   Stethoscope,
//   Phone,
//   Mail,
//   MoreVertical
// } from 'lucide-react';
// import PatientHealthForm from './PatientHealthForm';
// import axios from 'axios';

// const DoctorDashboard = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [patients, setPatients] = useState([]);
//   const [showHealthForm, setShowHealthForm] = useState(false);
//   const [selectedPatient, setSelectedPatient] = useState(null);
//   const [activeTab, setActiveTab] = useState('today');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showPatientRecords, setShowPatientRecords] = useState(false);

//   ;

//   useEffect(() => {
//     fetchAppointments();
//     fetchPatients();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const { data } = await axios.get('/appointment');
//       setAppointments(data);
//     } catch (error) {
//       console.error('Error fetching appointments:', error);
//     }
//   };

//   const fetchPatients = async () => {
//     try {
//       const { data } = await axios.get('/doctor/my-patients');
//       setPatients(data);
//     } catch (error) {
//       console.error('Error fetching patients:', error);
//     }
//   };

//   const todayAppointments = appointments.filter(apt => 
//     new Date(apt.date).toDateString() === new Date().toDateString()
//   );

//   const filteredAppointments = appointments.filter(app => {
//     if (activeTab === 'today') return new Date(app.date).toDateString() === new Date().toDateString();
//     if (activeTab === 'upcoming') return app.status === 'scheduled' && new Date(app.date) > new Date();
//     if (activeTab === 'completed') return app.status === 'completed';
//     if (activeTab === 'cancelled') return app.status === 'cancelled';
//     return true;
//   });

//   const filteredPatients = patients.filter(patient =>
//     patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.email.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const getStatusColor = (status) => {
//     switch(status) {
//       case 'scheduled': return 'bg-blue-100 text-blue-800';
//       case 'completed': return 'bg-green-100 text-green-800';
//       case 'cancelled': return 'bg-red-100 text-red-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const handleAddHealthRecord = (patient) => {
//     setSelectedPatient(patient);
//     setShowHealthForm(true);
//   };

//   const handleViewRecords = (patient) => {
//   setSelectedPatient(patient);
//   setShowPatientRecords(true);
// };

//   const updateAppointmentStatus = async (appointmentId, status) => {
//     try {
//       await axios.put(`/appointment/${appointmentId}`, { status });
//       fetchAppointments();
//     } catch (error) {
//       console.error('Error updating appointment:', error);
//     }
//   };

//   // Stats for the dashboard
//   const stats = [
//     {
//       title: "Today's Appointments",
//       value: todayAppointments.length,
//       icon: Calendar,
//       color: "text-blue-600",
//       bgColor: "bg-blue-100"
//     },
//     {
//       title: "Total Patients",
//       value: patients.length,
//       icon: Users,
//       color: "text-green-600",
//       bgColor: "bg-green-100"
//     },
//     {
//       title: "All Appointments",
//       value: appointments.length,
//       icon: FileText,
//       color: "text-purple-600",
//       bgColor: "bg-purple-100"
//     },
//     {
//       title: "Pending",
//       value: appointments.filter(a => a.status === 'scheduled').length,
//       icon: Clock,
//       color: "text-orange-600",
//       bgColor: "bg-orange-100"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 pb-12">
//       {/* Header */}
//       <div className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
//               <p className="text-gray-600 mt-1">Manage your patients and appointments</p>
//             </div>
//             <div className="flex space-x-3">
//               <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
//                 <Filter className="h-5 w-5 mr-2" />
//                 Filter
//                 <ChevronDown className="h-4 w-4 ml-2" />
//               </button>
//               <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-white hover:bg-blue-700 transition-colors">
//                 <Plus className="h-5 w-5 mr-2" />
//                 New Appointment
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
//                   <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
//                 </div>
//                 <div className={`p-3 rounded-lg ${stat.bgColor}`}>
//                   <stat.icon className={`h-6 w-6 ${stat.color}`} />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Appointments Section */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//             <div className="p-6 border-b border-gray-200">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-semibold text-gray-800">Appointments</h2>
//                 <div className="flex bg-gray-100 rounded-lg p-1">
//                   {['today', 'upcoming', 'completed', 'cancelled'].map((tab) => (
//                     <button
//                       key={tab}
//                       onClick={() => setActiveTab(tab)}
//                       className={`px-3 py-1 text-sm rounded-md transition-colors ${activeTab === tab 
//                         ? 'bg-white text-blue-600 shadow-sm' 
//                         : 'text-gray-600 hover:text-gray-800'
//                       }`}
//                     >
//                       {tab.charAt(0).toUpperCase() + tab.slice(1)}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//             <div className="p-6 max-h-96 overflow-y-auto">
//               {filteredAppointments.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                   <p className="text-gray-500 text-lg">
//                     {activeTab === 'today' 
//                       ? 'No appointments today' 
//                       : `No ${activeTab} appointments`
//                     }
//                   </p>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {filteredAppointments.map(appointment => (
//                     <div key={appointment._id} className="p-5 border border-gray-200 rounded-xl hover:border-blue-200 transition-colors">
//                       <div className="flex justify-between items-start mb-3">
//                         <div className="flex items-start">
//                           <div className="bg-blue-100 p-2 rounded-lg mr-4">
//                             <Stethoscope className="h-5 w-5 text-blue-600" />
//                           </div>
//                           <div>
//                             <h4 className="font-semibold text-gray-800">{appointment.patient.name}</h4>
//                             <p className="text-sm text-gray-600 mt-1 capitalize">{appointment.type}</p>
//                           </div>
//                         </div>
//                         <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
//                           {appointment.status}
//                         </span>
//                       </div>
                      
//                       <div className="grid grid-cols-2 gap-2 mb-4">
//                         <div className="flex items-center text-sm text-gray-500">
//                           <Calendar className="h-4 w-4 mr-1" />
//                           {new Date(appointment.date).toLocaleDateString()}
//                         </div>
//                         <div className="flex items-center text-sm text-gray-500">
//                           <Clock className="h-4 w-4 mr-1" />
//                           {appointment.time}
//                         </div>
//                       </div>
                      
//                       {appointment.symptoms && (
//                         <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded-lg">
//                           <span className="font-medium">Symptoms:</span> {appointment.symptoms}
//                         </p>
//                       )}
                      
//                       {appointment.status === 'scheduled' && (
//                         <div className="flex space-x-2">
//                           <button
//                             onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
//                             className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors flex-1"
//                           >
//                             Mark Complete
//                           </button>
//                           <button
//                             onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
//                             className="bg-red-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors flex-1"
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Patients Section */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//             <div className="p-6 border-b border-gray-200">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-semibold text-gray-800">My Patients</h2>
//                 <div className="relative">
//                   <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                   <input
//                     type="text"
//                     placeholder="Search patients..."
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                 </div>
//               </div>
//             </div>
//             <div className="p-6 max-h-96 overflow-y-auto">
//               {filteredPatients.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                   <p className="text-gray-500 text-lg">
//                     {searchTerm ? 'No patients found' : 'No patients assigned'}
//                   </p>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {filteredPatients.map(patient => (
//                     <div key={patient._id} className="p-5 border border-gray-200 rounded-xl hover:border-blue-200 transition-colors">
//                       <div className="flex justify-between items-start mb-4">
//                         <div className="flex items-start">
//                           <div className="bg-green-100 p-2 rounded-lg mr-4">
//                             <Users className="h-5 w-5 text-green-600" />
//                           </div>
//                           <div>
//                             <h4 className="font-semibold text-gray-800">{patient.name}</h4>
//                             <div className="flex items-center text-sm text-gray-600 mt-1">
//                               <Mail className="h-4 w-4 mr-1" />
//                               {patient.email}
//                             </div>
//                             {patient.phone && (
//                               <div className="flex items-center text-sm text-gray-600 mt-1">
//                                 <Phone className="h-4 w-4 mr-1" />
//                                 {patient.phone}
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                         <button className="text-gray-400 hover:text-gray-600">
//                           <MoreVertical className="h-5 w-5" />
//                         </button>
//                       </div>
                      
//                       {patient.profile?.medicalHistory && patient.profile.medicalHistory.length > 0 && (
//                         <div className="mb-4">
//                           <p className="text-xs font-medium text-gray-500 mb-1">MEDICAL HISTORY</p>
//                           <div className="flex flex-wrap gap-2">
//                             {patient.profile.medicalHistory.slice(0, 3).map((item, index) => (
//                               <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
//                                 {item}
//                               </span>
//                             ))}
//                             {patient.profile.medicalHistory.length > 3 && (
//                               <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
//                                 +{patient.profile.medicalHistory.length - 3} more
//                               </span>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                       <div className="flex space-x-10">
                      
//                       <button
//                         onClick={() => handleAddHealthRecord(patient)}
//                         className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
//                       >
//                         Add Health Record
//                       </button>
//                       <button
//   onClick={() => handleViewRecords(patient)}
//   className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors"
// >
//   View Records
// </button>
// </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Health Record Form Modal */}
//       {showHealthForm && (
//         <PatientHealthForm
//           patient={selectedPatient}
//           onClose={() => {
//             setShowHealthForm(false);
//             setSelectedPatient(null);
//           }}
//           onSuccess={() => {
//             setShowHealthForm(false);
//             setSelectedPatient(null);
//             fetchAppointments();
//           }}
//         />
//       )}
//       {showPatientRecords && (
//   <PatientRecord
//     patient={selectedPatient}
//     onClose={() => {
//       setShowPatientRecords(false);
//       setSelectedPatient(null);
//     }}
//   />
// )}
//     </div>
//   );
// };

// export default DoctorDashboard;

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  FileText, 
  Clock, 
  Plus, 
  Search, 
  Filter,
  ChevronDown,
  Stethoscope,
  Phone,
  Mail,
  MoreVertical,
  X,
  AlertCircle,
  RefreshCw,
  Eye,
  Edit,
  TrendingUp,
  Activity,
  Heart,
  Thermometer
} from 'lucide-react';
import PatientHealthForm from './PatientHealthForm';
import axios from 'axios';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [showHealthForm, setShowHealthForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [activeTab, setActiveTab] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [showPatientRecords, setShowPatientRecords] = useState(false);
  const [patientRecords, setPatientRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('🔄 Fetching appointments...');
      
      const token = localStorage.getItem('token');
      const { data } = await axios.get('/appointment', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      console.log('📦 Appointments API Response:', data);
      
      // Handle different response structures
      let appointmentsData = [];
      
      if (Array.isArray(data)) {
        appointmentsData = data;
      } else if (data.appointments && Array.isArray(data.appointments)) {
        appointmentsData = data.appointments;
      } else if (data.appointment && Array.isArray(data.appointment)) {
        appointmentsData = data.appointment;
      } else if (data.data && Array.isArray(data.data)) {
        appointmentsData = data.data;
      } else if (data.success && Array.isArray(data.appointments)) {
        appointmentsData = data.appointments;
      } else if (data.success && Array.isArray(data.appointment)) {
        appointmentsData = data.appointment;
      }
      
      console.log('📋 Processed appointments:', appointmentsData);
      setAppointments(Array.isArray(appointmentsData) ? appointmentsData : []);
      
    } catch (error) {
      console.error('❌ Error fetching appointments:', error);
      setError('Failed to load appointments');
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('/doctor/my-patients', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      console.log('📦 Patients API Response:', data);
      
      // Handle different response structures
      let patientsData = [];
      
      if (Array.isArray(data)) {
        patientsData = data;
      } else if (data.patients && Array.isArray(data.patients)) {
        patientsData = data.patients;
      } else if (data.data && Array.isArray(data.data)) {
        patientsData = data.data;
      } else if (data.success && Array.isArray(data.patients)) {
        patientsData = data.patients;
      }
      
      setPatients(Array.isArray(patientsData) ? patientsData : []);
      
    } catch (error) {
      console.error('Error fetching patients:', error);
      setPatients([]);
    }
  };

  const fetchPatientRecords = async (patientId) => {
    setRefreshing(true);
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get(`/doctor/patient/${patientId}/records`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      console.log('📦 Patient records API Response:', data);
      
      // Handle different response structures
      let recordsData = [];
      
      if (Array.isArray(data)) {
        recordsData = data;
      } else if (data.records && Array.isArray(data.records)) {
        recordsData = data.records;
      } else if (data.data && Array.isArray(data.data)) {
        recordsData = data.data;
      } else if (data.success && Array.isArray(data.records)) {
        recordsData = data.records;
      }
      
      setPatientRecords(Array.isArray(recordsData) ? recordsData : []);
      setShowPatientRecords(true);
      
    } catch (error) {
      console.error('Error fetching patient records:', error);
      setPatientRecords([]);
    } finally {
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAppointments();
    await fetchPatients();
    setRefreshing(false);
  };

  // Fixed appointment filtering logic
  const getFilteredAppointments = () => {
    if (!Array.isArray(appointments)) return [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    switch (activeTab) {
      case 'today':
        return appointments.filter(app => {
          const appDate = new Date(app.date);
          appDate.setHours(0, 0, 0, 0);
          return appDate.getTime() === today.getTime() && app.status === 'scheduled';
        });
      
      case 'upcoming':
        return appointments.filter(app => {
          const appDate = new Date(app.date);
          return appDate >= tomorrow && app.status === 'scheduled';
        });
      
      case 'completed':
        return appointments.filter(app => app.status === 'completed');
      
      case 'cancelled':
        return appointments.filter(app => app.status === 'cancelled');
      
      default:
        return appointments;
    }
  };

  const filteredAppointments = getFilteredAppointments();
  const filteredPatients = Array.isArray(patients) ? patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const getStatusColor = (status) => {
    switch(status) {
      case 'scheduled': return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'completed': return 'bg-green-100 text-green-800 border border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-200';
      case 'confirmed': return 'bg-blue-100 text-blue-800 border border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'scheduled': return <Clock className="h-3 w-3 mr-1" />;
      case 'completed': return <Calendar className="h-3 w-3 mr-1" />;
      case 'cancelled': return <X className="h-3 w-3 mr-1" />;
      default: return <Clock className="h-3 w-3 mr-1" />;
    }
  };

  const handleAddHealthRecord = (patient) => {
    setSelectedPatient(patient);
    setShowHealthForm(true);
  };

  const handleViewRecords = (patient) => {
    setSelectedPatient(patient);
    fetchPatientRecords(patient._id);
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/appointment/${appointmentId}`, { status }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      fetchAppointments();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  // Enhanced stats with better calculations
  const stats = [
    {
      title: "Today's Appointments",
      value: getFilteredAppointments().length,
      icon: Calendar,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      change: "+12%",
      trend: "up"
    },
    {
      title: "Total Patients",
      value: Array.isArray(patients) ? patients.length : 0,
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
      change: "+5%",
      trend: "up"
    },
    {
      title: "Completed",
      value: Array.isArray(appointments) ? appointments.filter(a => a.status === 'completed').length : 0,
      icon: FileText,
      color: "text-teal-600",
      bgColor: "bg-teal-100",
      change: "+8%",
      trend: "up"
    },
    {
      title: "Pending",
      value: Array.isArray(appointments) ? appointments.filter(a => a.status === 'scheduled').length : 0,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
      change: "-2%",
      trend: "down"
    }
  ];

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    
    try {
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      return `${formattedHour}:${minutes} ${ampm}`;
    } catch (error) {
      return timeString;
    }
  };

  const LoadingSpinner = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-emerald-200 rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Activity className="h-6 w-6 text-emerald-600 animate-pulse" />
          </div>
        </div>
        <p className="text-emerald-700 mt-4 font-medium">Loading your dashboard...</p>
      </div>
    </div>
  );

  const ErrorDisplay = () => (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center my-6">
      <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
      <h3 className="text-red-800 font-semibold mb-2 text-lg">Unable to Load Data</h3>
      <p className="text-red-600 mb-4">{error}</p>
      <button
        onClick={handleRefresh}
        className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition-colors font-medium"
      >
        Try Again
      </button>
    </div>
  );

  // Patient Records Modal Component
  const PatientRecordsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-emerald-50 to-green-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Medical Records for {selectedPatient?.name}
            </h2>
            <p className="text-sm text-gray-600 mt-1">Patient ID: {selectedPatient?._id}</p>
          </div>
          <button 
            onClick={() => setShowPatientRecords(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-white rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {refreshing ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
              <p className="text-gray-500 mt-3">Loading records...</p>
            </div>
          ) : !Array.isArray(patientRecords) || patientRecords.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-medium">No medical records found</p>
              <p className="text-gray-400 text-sm mt-2">Add health records to see them here</p>
            </div>
          ) : (
            <div className="space-y-6">
              {patientRecords.map((record, index) => (
                <div key={record._id || index} className="border border-gray-200 rounded-xl p-6 hover:border-emerald-200 transition-all bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        Visit on {formatDate(record.createdAt || record.date)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Doctor: {record.doctor?.name || 'Dr. Unknown'}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {record.createdAt ? new Date(record.createdAt).toLocaleTimeString() : 'N/A'}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {record.diagnosis && (
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h4 className="text-sm font-semibold text-emerald-800 mb-2 flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Diagnosis
                        </h4>
                        <p className="text-gray-800">{record.diagnosis}</p>
                      </div>
                    )}
                    
                    {record.treatment && (
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="text-sm font-semibold text-green-800 mb-2 flex items-center">
                          <Activity className="h-4 w-4 mr-2" />
                          Treatment
                        </h4>
                        <p className="text-gray-800">{record.treatment}</p>
                      </div>
                    )}
                  </div>
                  
                  {record.vitals && (
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                        <Thermometer className="h-4 w-4 mr-2" />
                        Vitals
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {record.vitals.bloodPressure && (
                          <div className="text-center bg-white p-3 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500">Blood Pressure</p>
                            <p className="text-sm font-bold text-gray-800">{record.vitals.bloodPressure}</p>
                          </div>
                        )}
                        {record.vitals.temperature && (
                          <div className="text-center bg-white p-3 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500">Temperature</p>
                            <p className="text-sm font-bold text-gray-800">{record.vitals.temperature}°F</p>
                          </div>
                        )}
                        {record.vitals.heartRate && (
                          <div className="text-center bg-white p-3 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500">Heart Rate</p>
                            <p className="text-sm font-bold text-gray-800">{record.vitals.heartRate} bpm</p>
                          </div>
                        )}
                        {record.vitals.weight && (
                          <div className="text-center bg-white p-3 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500">Weight</p>
                            <p className="text-sm font-bold text-gray-800">{record.vitals.weight} kg</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {record.notes && (
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Clinical Notes</h4>
                      <p className="text-gray-800 text-sm bg-gray-50 p-3 rounded-lg">{record.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 pb-12">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                Doctor Dashboard
              </h1>
              <p className="text-gray-600 mt-2">Welcome back! Here's your daily overview</p>
              {error && (
                <div className="mt-2 p-3 bg-red-100 border border-red-300 rounded-xl text-red-700 text-sm">
                  {error}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center px-4 py-2 border border-emerald-200 rounded-xl text-emerald-700 bg-white hover:bg-emerald-50 transition-colors disabled:opacity-50 font-medium"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
              <button className="flex items-center px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 border border-transparent rounded-xl text-white hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg hover:shadow-xl font-medium">
                <Plus className="h-4 w-4 mr-2" />
                New Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {error && <ErrorDisplay />}
        
        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-sm p-6 border border-emerald-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Appointments Section */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-sm border border-emerald-100">
            <div className="p-6 border-b border-emerald-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-emerald-600" />
                  Appointments
                </h2>
                <div className="flex bg-emerald-100 rounded-xl p-1">
                  {[
                    { key: 'today', label: 'Today', count: appointments.filter(app => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      const appDate = new Date(app.date);
                      appDate.setHours(0, 0, 0, 0);
                      return appDate.getTime() === today.getTime() && app.status === 'scheduled';
                    }).length },
                    { key: 'upcoming', label: 'Upcoming', count: appointments.filter(app => {
                      const tomorrow = new Date();
                      tomorrow.setDate(tomorrow.getDate() + 1);
                      tomorrow.setHours(0, 0, 0, 0);
                      return new Date(app.date) >= tomorrow && app.status === 'scheduled';
                    }).length },
                    { key: 'completed', label: 'Completed', count: appointments.filter(app => app.status === 'completed').length },
                    { key: 'cancelled', label: 'Cancelled', count: appointments.filter(app => app.status === 'cancelled').length }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`px-4 py-2 text-sm rounded-lg transition-all duration-200 flex items-center gap-2 ${
                        activeTab === tab.key 
                          ? 'bg-white text-emerald-600 shadow-lg font-semibold' 
                          : 'text-emerald-700 hover:text-emerald-800 hover:bg-white/50'
                      }`}
                    >
                      {tab.label}
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        activeTab === tab.key ? 'bg-emerald-100 text-emerald-600' : 'bg-emerald-200/50 text-emerald-700'
                      }`}>
                        {tab.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto">
              {!Array.isArray(filteredAppointments) || filteredAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-16 w-16 text-emerald-200 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg font-medium">
                    {activeTab === 'today' 
                      ? 'No appointments scheduled for today' 
                      : `No ${activeTab} appointments`
                    }
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    {activeTab === 'today' ? 'Enjoy your day!' : 'Check back later for updates'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAppointments.map(appointment => (
                    <div key={appointment._id} className="group p-5 border border-emerald-100 rounded-xl hover:border-emerald-300 hover:shadow-lg transition-all duration-300 bg-white/50">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-br from-emerald-100 to-green-100 p-3 rounded-xl mr-4">
                            <Stethoscope className="h-5 w-5 text-emerald-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800 text-lg">
                              {appointment.patient?.name || 'Unknown Patient'}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1 capitalize">
                              {appointment.type || 'General Consultation'}
                            </p>
                          </div>
                        </div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(appointment.status)}`}>
                          {getStatusIcon(appointment.status)}
                          {appointment.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center text-sm text-gray-600 bg-emerald-50/50 p-2 rounded-lg">
                          <Calendar className="h-4 w-4 mr-2 text-emerald-600" />
                          {formatDate(appointment.date)}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 bg-emerald-50/50 p-2 rounded-lg">
                          <Clock className="h-4 w-4 mr-2 text-emerald-600" />
                          {formatTime(appointment.timeSlot || appointment.time)}
                        </div>
                      </div>
                      
                      {appointment.reason && (
                        <p className="text-sm text-gray-700 mb-4 bg-emerald-50/30 p-3 rounded-lg border border-emerald-100">
                          <span className="font-semibold text-emerald-700">Reason:</span> {appointment.reason}
                        </p>
                      )}
                      
                      {appointment.status === 'scheduled' && (
                        <div className="flex space-x-3">
                          <button
                            onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                            className="flex-1 bg-gradient-to-r from-emerald-600 to-green-600 text-white px-4 py-2 rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg hover:shadow-xl font-medium"
                          >
                            Mark Complete
                          </button>
                          <button
                            onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                            className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 text-white px-4 py-2 rounded-xl hover:from-red-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Patients Section */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-sm border border-emerald-100">
            <div className="p-6 border-b border-emerald-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-green-600" />
                  My Patients
                </h2>
                <div className="relative">
                  <Search className="h-4 w-4 text-emerald-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    className="pl-10 pr-4 py-2 border border-emerald-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 w-64 bg-white/50"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto">
              {!Array.isArray(filteredPatients) || filteredPatients.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-16 w-16 text-emerald-200 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg font-medium">
                    {searchTerm ? 'No patients found' : 'No patients assigned yet'}
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    {searchTerm ? 'Try adjusting your search' : 'Patients will appear here once assigned'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredPatients.map(patient => (
                    <div key={patient._id} className="group p-5 border border-emerald-100 rounded-xl hover:border-green-300 hover:shadow-lg transition-all duration-300 bg-white/50">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-3 rounded-xl mr-4">
                            <Users className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800 text-lg">{patient.name}</h4>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <Mail className="h-4 w-4 mr-1 text-emerald-500" />
                              {patient.email}
                            </div>
                            {patient.phone && (
                              <div className="flex items-center text-sm text-gray-600 mt-1">
                                <Phone className="h-4 w-4 mr-1 text-emerald-500" />
                                {patient.phone}
                              </div>
                            )}
                          </div>
                        </div>
                        <button className="text-emerald-400 hover:text-emerald-600 transition-colors p-2 hover:bg-emerald-50 rounded-lg">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                      
                      {patient.profile?.medicalHistory && Array.isArray(patient.profile.medicalHistory) && patient.profile.medicalHistory.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-emerald-700 mb-2">MEDICAL HISTORY</p>
                          <div className="flex flex-wrap gap-2">
                            {patient.profile.medicalHistory.slice(0, 3).map((item, index) => (
                              <span key={index} className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-lg font-medium">
                                {item}
                              </span>
                            ))}
                            {patient.profile.medicalHistory.length > 3 && (
                              <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-lg font-medium">
                                +{patient.profile.medicalHistory.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleViewRecords(patient)}
                          className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-4 py-2 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Records
                        </button>
                        <button
                          onClick={() => handleAddHealthRecord(patient)}
                          className="flex-1 bg-gradient-to-r from-emerald-600 to-green-600 text-white px-4 py-2 rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Add Record
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Health Record Form Modal */}
      {showHealthForm && (
        <PatientHealthForm
          patient={selectedPatient}
          onClose={() => {
            setShowHealthForm(false);
            setSelectedPatient(null);
          }}
          onSuccess={() => {
            setShowHealthForm(false);
            setSelectedPatient(null);
            fetchAppointments();
          }}
        />
      )}

      {/* Patient Records Modal */}
      {showPatientRecords && <PatientRecordsModal />}
    </div>
  );
};

export default DoctorDashboard;