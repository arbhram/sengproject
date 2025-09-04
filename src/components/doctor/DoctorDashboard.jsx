import React, { useState, useEffect } from 'react';
import PatientRecord from './PatientRecord';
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
  MoreVertical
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

  ;

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await axios.get('/appointment');
      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchPatients = async () => {
    try {
      const { data } = await axios.get('/doctor/my-patients');
      setPatients(data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const todayAppointments = appointments.filter(apt => 
    new Date(apt.date).toDateString() === new Date().toDateString()
  );

  const filteredAppointments = appointments.filter(app => {
    if (activeTab === 'today') return new Date(app.date).toDateString() === new Date().toDateString();
    if (activeTab === 'upcoming') return app.status === 'scheduled' && new Date(app.date) > new Date();
    if (activeTab === 'completed') return app.status === 'completed';
    if (activeTab === 'cancelled') return app.status === 'cancelled';
    return true;
  });

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddHealthRecord = (patient) => {
    setSelectedPatient(patient);
    setShowHealthForm(true);
  };

  const handleViewRecords = (patient) => {
  setSelectedPatient(patient);
  setShowPatientRecords(true);
};

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      await axios.put(`/appointment/${appointmentId}`, { status });
      fetchAppointments();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  // Stats for the dashboard
  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length,
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Total Patients",
      value: patients.length,
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "All Appointments",
      value: appointments.length,
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Pending",
      value: appointments.filter(a => a.status === 'scheduled').length,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your patients and appointments</p>
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Filter className="h-5 w-5 mr-2" />
                Filter
                <ChevronDown className="h-4 w-4 ml-2" />
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-white hover:bg-blue-700 transition-colors">
                <Plus className="h-5 w-5 mr-2" />
                New Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Appointments Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Appointments</h2>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  {['today', 'upcoming', 'completed', 'cancelled'].map((tab) => (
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
            <div className="p-6 max-h-96 overflow-y-auto">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    {activeTab === 'today' 
                      ? 'No appointments today' 
                      : `No ${activeTab} appointments`
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAppointments.map(appointment => (
                    <div key={appointment._id} className="p-5 border border-gray-200 rounded-xl hover:border-blue-200 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-start">
                          <div className="bg-blue-100 p-2 rounded-lg mr-4">
                            <Stethoscope className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{appointment.patient.name}</h4>
                            <p className="text-sm text-gray-600 mt-1 capitalize">{appointment.type}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(appointment.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {appointment.time}
                        </div>
                      </div>
                      
                      {appointment.symptoms && (
                        <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded-lg">
                          <span className="font-medium">Symptoms:</span> {appointment.symptoms}
                        </p>
                      )}
                      
                      {appointment.status === 'scheduled' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                            className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors flex-1"
                          >
                            Mark Complete
                          </button>
                          <button
                            onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                            className="bg-red-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors flex-1"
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
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">My Patients</h2>
                <div className="relative">
                  <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto">
              {filteredPatients.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    {searchTerm ? 'No patients found' : 'No patients assigned'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredPatients.map(patient => (
                    <div key={patient._id} className="p-5 border border-gray-200 rounded-xl hover:border-blue-200 transition-colors">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-start">
                          <div className="bg-green-100 p-2 rounded-lg mr-4">
                            <Users className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{patient.name}</h4>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <Mail className="h-4 w-4 mr-1" />
                              {patient.email}
                            </div>
                            {patient.phone && (
                              <div className="flex items-center text-sm text-gray-600 mt-1">
                                <Phone className="h-4 w-4 mr-1" />
                                {patient.phone}
                              </div>
                            )}
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                      
                      {patient.profile?.medicalHistory && patient.profile.medicalHistory.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-gray-500 mb-1">MEDICAL HISTORY</p>
                          <div className="flex flex-wrap gap-2">
                            {patient.profile.medicalHistory.slice(0, 3).map((item, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                {item}
                              </span>
                            ))}
                            {patient.profile.medicalHistory.length > 3 && (
                              <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                +{patient.profile.medicalHistory.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      <div className="flex space-x-10">
                      
                      <button
                        onClick={() => handleAddHealthRecord(patient)}
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                      >
                        Add Health Record
                      </button>
                      <button
  onClick={() => handleViewRecords(patient)}
  className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors"
>
  View Records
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
      {showPatientRecords && (
  <PatientRecord
    patient={selectedPatient}
    onClose={() => {
      setShowPatientRecords(false);
      setSelectedPatient(null);
    }}
  />
)}
    </div>
  );
};

export default DoctorDashboard;

// import React, { useState, useEffect } from 'react';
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
//   MoreVertical,
//   X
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
//   const [patientRecords, setPatientRecords] = useState([]);
//   const [loadingRecords, setLoadingRecords] = useState(false);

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

//   const fetchPatientRecords = async (patientId) => {
//     setLoadingRecords(true);
//     try {
//       const { data } = await axios.get(`/doctor/patient/${patientId}/records`);
//       setPatientRecords(data);
//       setShowPatientRecords(true);
//     } catch (error) {
//       console.error('Error fetching patient records:', error);
//     } finally {
//       setLoadingRecords(false);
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
//     setSelectedPatient(patient);
//     fetchPatientRecords(patient._id);
//   };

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

//   // Patient Records Modal Component
//   const PatientRecordsModal = () => (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
//         <div className="flex justify-between items-center p-6 border-b border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Medical Records for {selectedPatient?.name}
//           </h2>
//           <button 
//             onClick={() => setShowPatientRecords(false)}
//             className="text-gray-400 hover:text-gray-600"
//           >
//             <X className="h-6 w-6" />
//           </button>
//         </div>
        
//         <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
//           {loadingRecords ? (
//             <div className="text-center py-8">
//               <p className="text-gray-500">Loading records...</p>
//             </div>
//           ) : patientRecords.length === 0 ? (
//             <div className="text-center py-8">
//               <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//               <p className="text-gray-500 text-lg">No medical records found</p>
//             </div>
//           ) : (
//             <div className="space-y-6">
//               {patientRecords.map((record, index) => (
//                 <div key={record._id || index} className="border border-gray-200 rounded-xl p-5">
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <h3 className="font-semibold text-gray-800">
//                         Visit on {new Date(record.createdAt).toLocaleDateString()}
//                       </h3>
//                       <p className="text-sm text-gray-600">
//                         Doctor: {record.doctor?.name || 'Unknown'}
//                       </p>
//                     </div>
//                     <span className="text-sm text-gray-500">
//                       {new Date(record.createdAt).toLocaleTimeString()}
//                     </span>
//                   </div>
                  
//                   {record.diagnosis && (
//                     <div className="mb-4">
//                       <h4 className="text-sm font-medium text-gray-700 mb-1">Diagnosis</h4>
//                       <p className="text-gray-800">{record.diagnosis}</p>
//                     </div>
//                   )}
                  
//                   {record.treatment && (
//                     <div className="mb-4">
//                       <h4 className="text-sm font-medium text-gray-700 mb-1">Treatment</h4>
//                       <p className="text-gray-800">{record.treatment}</p>
//                     </div>
//                   )}
                  
//                   {record.vitals && (
//                     <div className="mb-4">
//                       <h4 className="text-sm font-medium text-gray-700 mb-2">Vitals</h4>
//                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                         {record.vitals.bloodPressure && (
//                           <div>
//                             <p className="text-xs text-gray-500">Blood Pressure</p>
//                             <p className="text-sm">{record.vitals.bloodPressure}</p>
//                           </div>
//                         )}
//                         {record.vitals.temperature && (
//                           <div>
//                             <p className="text-xs text-gray-500">Temperature</p>
//                             <p className="text-sm">{record.vitals.temperature}°F</p>
//                           </div>
//                         )}
//                         {record.vitals.heartRate && (
//                           <div>
//                             <p className="text-xs text-gray-500">Heart Rate</p>
//                             <p className="text-sm">{record.vitals.heartRate} bpm</p>
//                           </div>
//                         )}
//                         {record.vitals.weight && (
//                           <div>
//                             <p className="text-xs text-gray-500">Weight</p>
//                             <p className="text-sm">{record.vitals.weight} kg</p>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   )}
                  
//                   {record.medications && record.medications.length > 0 && (
//                     <div className="mb-4">
//                       <h4 className="text-sm font-medium text-gray-700 mb-2">Medications</h4>
//                       <div className="space-y-2">
//                         {record.medications.map((med, idx) => (
//                           <div key={idx} className="text-sm">
//                             <span className="font-medium">{med.name}</span> - {med.dosage} ({med.frequency}) for {med.duration}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
                  
//                   {record.notes && (
//                     <div>
//                       <h4 className="text-sm font-medium text-gray-700 mb-1">Notes</h4>
//                       <p className="text-gray-800 text-sm">{record.notes}</p>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );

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
                      
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => handleViewRecords(patient)}
//                           className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors"
//                         >
//                           View Records
//                         </button>
//                         <button
//                           onClick={() => handleAddHealthRecord(patient)}
//                           className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
//                         >
//                           Add Record
//                         </button>
//                       </div>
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

//       {/* Patient Records Modal */}
//       {showPatientRecords && <PatientRecordsModal />}
//     </div>
//   );
// };

// export default DoctorDashboard;