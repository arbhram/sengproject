

// import React, { useState, useEffect } from 'react';

// import { X, Clock, UserCheck, List, QrCode, Search, Filter, RefreshCw, Printer, CheckCircle, User } from 'lucide-react';
// import axios from 'axios';

// const PatientManagementModal = ({ isOpen, onClose }) => {
//   const [activeTab, setActiveTab] = useState('checkin');
//   const [appointments, setAppointments] = useState([]);
//   const [waitlist, setWaitlist] = useState([]);
//   const [checkedInPatients, setCheckedInPatients] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [generatedToken, setGeneratedToken] = useState(null);
//   const [currentToken, setCurrentToken] = useState(null);

//   useEffect(() => {
//     if (isOpen) {
//       fetchAppointments();
//       fetchWaitlist();
//       fetchCheckedInPatients();
//     }
//   }, [isOpen, filterDate]);

//   const fetchAppointments = async () => {
//     setIsLoading(true);
//     try {
//       const { data } = await axios.get('/appointment', {
//         params: { date: filterDate },
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
//       setAppointments(data);
//     } catch (error) {
//       console.error('Error fetching appointments:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fetchWaitlist = async () => {
//     try {
//       const { data } = await axios.get('/appointment/waitlist', {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
//       setWaitlist(data);
//     } catch (error) {
//       console.error('Error fetching waitlist:', error);
//     }
//   };

//   const fetchCheckedInPatients = async () => {
//     try {
//       const { data } = await axios.get('/appointment/checkedin', {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
//       setCheckedInPatients(data);
//     } catch (error) {
//       console.error('Error fetching checked-in patients:', error);
//     }
//   };

//   const handleCheckIn = async (appointmentId) => {
//     try {
//       await axios.post('/appointment/checkin', 
//         { 
//           appointmentId,
//           method: 'online',
//           location: 'Pakenham Hospital - Main Building'
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );
//       fetchAppointments();
//       fetchCheckedInPatients();
//       alert('Patient checked in successfully!');
//     } catch (error) {
//       console.error('Error checking in patient:', error);
//       alert('Failed to check in patient: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const handleCheckInFromWaitlist = async (waitlistId) => {
//     try {
//       await axios.post('/appointment/waitlist/checkin', 
//         { waitlistId },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );
//       fetchWaitlist();
//       fetchCheckedInPatients();
//       alert('Patient checked in from waitlist!');
//     } catch (error) {
//       console.error('Error checking in from waitlist:', error);
//       alert('Failed to check in: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const generateTokenAndAddToWaitlist = async (appointment) => {
//     try {
//       const response = await axios.post('/appointment/generate-token-waitlist', {
//         appointmentId: appointment._id
//       }, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
      
//       const { token, waitlistEntry } = response.data;
      
//       // Remove from appointments and add to waitlist
//       setAppointments(prev => prev.filter(a => a._id !== appointment._id));
//       setWaitlist(prev => [...prev, waitlistEntry]);
      
//       // Show the generated token
//       setGeneratedToken(token);
//       setCurrentToken(token);
      
//       alert('Token generated and patient added to waitlist successfully!');
//     } catch (error) {
//       console.error('Error generating token and adding to waitlist:', error);
//       alert('Failed to process: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const generateTokenForExistingWaitlist = async (waitlistItem) => {
//     try {
//       const { data } = await axios.post('/appointment/generate-token', {
//         patientId: waitlistItem.patient._id,
//         type: 'waitlist'
//       }, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
      
//       // Update the waitlist item with the new token
//       await axios.patch(`/appointment/waitlist/${waitlistItem._id}`, {
//         token: data.token
//       }, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
      
//       setGeneratedToken(data.token);
//       setCurrentToken(data.token);
//       fetchWaitlist(); // Refresh to show updated token
//     } catch (error) {
//       console.error('Error generating token for waitlist:', error);
//       alert('Failed to generate token: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const removeFromWaitlist = async (waitlistId) => {
//     try {
//       await axios.delete(`/appointment/waitlist/${waitlistId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       });
//       fetchWaitlist();
//       alert('Removed from waitlist successfully!');
//     } catch (error) {
//       console.error('Error removing from waitlist:', error);
//       alert('Failed to remove from waitlist: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const completeAppointment = async (patientId) => {
//     try {
//       await axios.post('/appointment/complete', 
//         { patientId },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );
//       fetchCheckedInPatients();
//       alert('Appointment marked as completed!');
//     } catch (error) {
//       console.error('Error completing appointment:', error);
//       alert('Failed to complete appointment: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const printToken = () => {
//     const printContent = `
//       <div style="text-align: center; font-family: Arial, sans-serif; padding: 20px;">
//         <h2>Clinic Token</h2>
//         <div style="font-size: 24px; font-weight: bold; margin: 20px 0;">${currentToken}</div>
//         <p>Please keep this token with you. It will be called when your turn comes.</p>
//         <p>Generated on: ${new Date().toLocaleString()}</p>
//       </div>
//     `;
    
//     const printWindow = window.open('', '_blank');
//     printWindow.document.write(printContent);
//     printWindow.document.close();
//     printWindow.print();
//   };

//   const filteredAppointments = appointments.filter(appt => 
//     appt.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     appt.doctor?.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const filteredWaitlist = waitlist.filter(item => 
//     item.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     item.doctor?.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const filteredCheckedIn = checkedInPatients.filter(patient => 
//     patient.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.doctor?.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
//         {/* Header */}
//         <div className="flex justify-between items-center p-6 border-b border-gray-200">
//           <h2 className="text-2xl font-bold text-gray-800">Clinic Queue Management System</h2>
//           <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="flex border-b border-gray-200">
//           <button
//             className={`flex items-center px-6 py-4 font-medium text-sm ${activeTab === 'checkin' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
//             onClick={() => setActiveTab('checkin')}
//           >
//             <UserCheck className="h-4 w-4 mr-2" />
//             Appointments ({appointments.length})
//           </button>
//           <button
//             className={`flex items-center px-6 py-4 font-medium text-sm ${activeTab === 'waitlist' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
//             onClick={() => setActiveTab('waitlist')}
//           >
//             <List className="h-4 w-4 mr-2" />
//             Waiting Queue ({waitlist.length})
//           </button>
//           <button
//             className={`flex items-center px-6 py-4 font-medium text-sm ${activeTab === 'checkedin' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
//             onClick={() => setActiveTab('checkedin')}
//           >
//             <User className="h-4 w-4 mr-2" />
//             With Doctor ({checkedInPatients.length})
//           </button>
//         </div>

//         {/* Search and Filter */}
//         <div className="p-4 bg-gray-50 flex flex-wrap gap-3">
//           <div className="relative flex-1 min-w-[200px]">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search patients or doctors..."
//               className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <div className="flex items-center gap-2">
//             <Filter className="h-4 w-4 text-gray-500" />
//             <input
//               type="date"
//               className="px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//               value={filterDate}
//               onChange={(e) => setFilterDate(e.target.value)}
//             />
//           </div>
//           <button 
//             onClick={() => {
//               if (activeTab === 'checkin') fetchAppointments();
//               else if (activeTab === 'waitlist') fetchWaitlist();
//               else fetchCheckedInPatients();
//             }}
//             className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center"
//           >
//             <RefreshCw className="h-4 w-4 mr-1" />
//             Refresh
//           </button>
//         </div>

//         {/* Content */}
//         <div className="flex-1 overflow-auto p-4">
//           {isLoading ? (
//             <div className="flex justify-center items-center h-40">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
//             </div>
//           ) : activeTab === 'checkin' ? (
//             <div className="space-y-3">
//               {filteredAppointments.length === 0 ? (
//                 <div className="text-center py-10 text-gray-500">
//                   <Clock className="h-12 w-12 mx-auto mb-3 text-gray-400" />
//                   <p>No appointments scheduled for {new Date(filterDate).toLocaleDateString()}</p>
//                 </div>
//               ) : (
//                 filteredAppointments.map(appointment => (
//                   <div key={appointment._id} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
//                     <div className="flex justify-between items-start">
//                       <div className="flex-1">
//                         <h3 className="font-semibold text-gray-800">{appointment.patient?.name || 'Unknown Patient'}</h3>
//                         <p className="text-sm text-gray-600">Appointment with Dr. {appointment.doctor?.name || 'Unknown Doctor'}</p>
//                         <p className="text-sm text-gray-500">
//                           {new Date(appointment.date).toLocaleDateString()} at {appointment.timeSlot}
//                         </p>
//                         {appointment.reason && (
//                           <p className="text-sm text-gray-500 mt-1">Reason: {appointment.reason}</p>
//                         )}
//                       </div>
//                       <div className="flex flex-col gap-2">
//                         <button
//                           onClick={() => handleCheckIn(appointment._id)}
//                           className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
//                         >
//                           Check In
//                         </button>
//                         <button
//                           onClick={() => generateTokenAndAddToWaitlist(appointment)}
//                           className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 flex items-center"
//                         >
//                           <QrCode className="h-4 w-4 mr-1" />
//                           Generate Token
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           ) : activeTab === 'waitlist' ? (
//             <div className="space-y-3">
//               {filteredWaitlist.length === 0 ? (
//                 <div className="text-center py-10 text-gray-500">
//                   <List className="h-12 w-12 mx-auto mb-3 text-gray-400" />
//                   <p>No patients in the waiting queue</p>
//                 </div>
//               ) : (
//                 filteredWaitlist.map(item => (
//                   <div key={item._id} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
//                     <div className="flex justify-between items-start">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 mb-2">
//                           <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
//                             Position: {item.position}
//                           </span>
//                           {item.token && (
//                             <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
//                               Token: {item.token}
//                             </span>
//                           )}
//                           <span className="text-xs text-gray-500">
//                             Added: {new Date(item.createdAt).toLocaleTimeString()}
//                           </span>
//                         </div>
//                         <h3 className="font-semibold text-gray-800">{item.patient?.name || 'Unknown Patient'}</h3>
//                         <p className="text-sm text-gray-600">Requested Dr. {item.doctor?.name || 'Unknown Doctor'}</p>
//                         <p className="text-sm text-gray-500">
//                           For: {new Date(item.requestedDate).toLocaleDateString()} at {item.timeSlot || 'Any time'}
//                         </p>
//                         {item.reason && (
//                           <p className="text-sm text-gray-500 mt-1">Reason: {item.reason}</p>
//                         )}
//                       </div>
//                       <div className="flex flex-col gap-2">
//                         {!item.token ? (
//                           <button
//                             onClick={() => generateTokenForExistingWaitlist(item)}
//                             className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center"
//                           >
//                             <QrCode className="h-4 w-4 mr-1" />
//                             Generate Token
//                           </button>
//                         ) : (
//                           <button
//                             onClick={() => {
//                               setGeneratedToken(item.token);
//                               setCurrentToken(item.token);
//                             }}
//                             className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center"
//                           >
//                             <QrCode className="h-4 w-4 mr-1" />
//                             View Token
//                           </button>
//                         )}
//                         <button
//                           onClick={() => handleCheckInFromWaitlist(item._id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
//                         >
//                           Check In to Doctor
//                         </button>
//                         <button
//                           onClick={() => removeFromWaitlist(item._id)}
//                           className="px-4 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           ) : (
//             <div className="space-y-3">
//               {filteredCheckedIn.length === 0 ? (
//                 <div className="text-center py-10 text-gray-500">
//                   <User className="h-12 w-12 mx-auto mb-3 text-gray-400" />
//                   <p>No patients currently with doctors</p>
//                 </div>
//               ) : (
//                 filteredCheckedIn.map(patient => (
//                   <div key={patient._id} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
//                     <div className="flex justify-between items-start">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 mb-2">
//                           <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
//                             With Doctor
//                           </span>
//                           {patient.token && (
//                             <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
//                               Token: {patient.token}
//                             </span>
//                           )}
//                           <span className="text-xs text-gray-500">
//                             Checked in: {new Date(patient.checkInTime).toLocaleTimeString()}
//                           </span>
//                         </div>
//                         <h3 className="font-semibold text-gray-800">{patient.patient?.name || 'Unknown Patient'}</h3>
//                         <p className="text-sm text-gray-600">Seeing Dr. {patient.doctor?.name || 'Unknown Doctor'}</p>
//                         <p className="text-sm text-gray-500">
//                           Appointment: {new Date(patient.date).toLocaleDateString()} at {patient.timeSlot}
//                         </p>
//                       </div>
//                       <div className="flex flex-col gap-2">
//                         <button
//                           onClick={() => completeAppointment(patient.patient._id)}
//                           className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center"
//                         >
//                           <CheckCircle className="h-4 w-4 mr-1" />
//                           Complete Visit
//                         </button>
//                         {patient.token && (
//                           <button
//                             onClick={() => {
//                               setGeneratedToken(patient.token);
//                               setCurrentToken(patient.token);
//                             }}
//                             className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 flex items-center"
//                           >
//                             <QrCode className="h-4 w-4 mr-1" />
//                             View Token
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           )}
//         </div>

//         {/* Token Display Modal */}
//         {generatedToken && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60 p-4">
//             <div className="bg-white rounded-2xl p-6 max-w-md w-full">
//               <div className="text-center">
//                 <QrCode className="h-24 w-24 mx-auto mb-4 text-indigo-600" />
//                 <h3 className="text-xl font-bold text-gray-800 mb-2">Clinic Token</h3>
//                 <div className="text-4xl font-bold text-indigo-600 mb-4">{generatedToken}</div>
//                 <p className="text-gray-600 mb-6">
//                   Please provide this token to the patient for queue management.
//                 </p>
//                 <div className="flex gap-3 justify-center">
//                   <button
//                     onClick={printToken}
//                     className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 flex items-center"
//                   >
//                     <Printer className="h-4 w-4 mr-1" />
//                     Print
//                   </button>
//                   <button
//                     onClick={() => {
//                       setGeneratedToken(null);
//                       setCurrentToken(null);
//                     }}
//                     className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
//                   >
//                     Close
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PatientManagementModal;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Search, Filter, Calendar, User, Clock, FileText, X, AlertCircle } from 'lucide-react';

// const PatientManagementModal = ({ isOpen, onClose }) => {
//   const [patients, setPatients] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [filteredPatients, setFilteredPatients] = useState([]);
//   const [selectedDoctor, setSelectedDoctor] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedPatient, setSelectedPatient] = useState(null);
//   const [patientHistory, setPatientHistory] = useState([]);
//   const [showHistoryModal, setShowHistoryModal] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (isOpen) {
//       fetchAllData();
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     filterPatients();
//   }, [patients, selectedDoctor, searchTerm]);

//   const fetchAllData = async () => {
//     try {
//       setLoading(true);
//       setError('');
//       await Promise.all([fetchPatients(), fetchDoctors()]);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//       setError('Failed to load data. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchPatients = async () => {
//     try {
//       const { data } = await axios.get('/admin/patients');
//       console.log('Fetched patients:', data); // Debug log
//       setPatients(data);
//       setFilteredPatients(data);
//     } catch (error) {
//       console.error('Error fetching patients:', error);
//       setError('Failed to load patients. Please check console for details.');
//       // Fallback: try the simple endpoint
//       try {
//         const { data } = await axios.get('/admin/patients/simple');
//         setPatients(data);
//         setFilteredPatients(data);
//       } catch (fallbackError) {
//         console.error('Fallback error:', fallbackError);
//       }
//     }
//   };

//   const fetchDoctors = async () => {
//     try {
//       const { data } = await axios.get('/admin/doctors');
//       setDoctors(data);
//     } catch (error) {
//       console.error('Error fetching doctors:', error);
//     }
//   };

//   const fetchPatientHistory = async (patientUserId) => {
//     try {
//       const { data } = await axios.get(`/doctor/patient/${patientUserId}/records`);
//       setPatientHistory(data);
//       setShowHistoryModal(true);
//     } catch (error) {
//       console.error('Error fetching patient history:', error);
//       alert('Failed to load patient history. Please try again.');
//     }
//   };

//   const filterPatients = () => {
//     let filtered = patients;

//     // Filter by doctor
//     if (selectedDoctor) {
//       filtered = filtered.filter(patient => {
//         // Check if patient has waitlist entries with this doctor
//         const hasDoctorInWaitlist = patient.waitlistEntries?.some(entry => 
//           entry.doctorId?._id === selectedDoctor
//         );
        
//         // You might want to add other doctor associations here
//         return hasDoctorInWaitlist;
//       });
//     }

//     // Filter by search term
//     if (searchTerm) {
//       const term = searchTerm.toLowerCase();
//       filtered = filtered.filter(patient =>
//         patient.user?.name?.toLowerCase().includes(term) ||
//         patient.user?.email?.toLowerCase().includes(term) ||
//         patient.patientId?.toLowerCase().includes(term) ||
//         patient.user?.phone?.toLowerCase().includes(term)
//       );
//     }

//     setFilteredPatients(filtered);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     return new Date(dateString).toLocaleDateString();
//   };

//   if (!isOpen) return null;

//   return (
//     <>
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
//           {/* Header */}
//           <div className="flex justify-between items-center p-6 border-b border-gray-200">
//             <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//             >
//               <X className="h-5 w-5" />
//             </button>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-6 mt-4 rounded">
//               <div className="flex items-center">
//                 <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
//                 <p className="text-red-700">{error}</p>
//               </div>
//             </div>
//           )}

//           {/* Filters */}
//           <div className="p-6 bg-gray-50 border-b border-gray-200">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search patients..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>

//               <div className="relative">
//                 <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                 <select
//                   value={selectedDoctor}
//                   onChange={(e) => setSelectedDoctor(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
//                 >
//                   <option value="">All Doctors</option>
//                   {doctors.map(doctor => (
//                     <option key={doctor._id} value={doctor._id}>
//                       {doctor.name} {doctor.specialty ? `- ${doctor.specialty}` : ''}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="text-sm text-gray-600 flex items-center">
//                 Showing {filteredPatients.length} of {patients.length} patients
//               </div>
//             </div>
//           </div>

//           {/* Patients List */}
//           <div className="overflow-y-auto max-h-[60vh]">
//             {loading ? (
//               <div className="p-8 text-center">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//                 <p className="mt-4 text-gray-600">Loading patients...</p>
//               </div>
//             ) : filteredPatients.length === 0 ? (
//               <div className="p-8 text-center">
//                 <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   {patients.length === 0 ? 'No patients found in system' : 'No patients match your filters'}
//                 </p>
//               </div>
//             ) : (
//               <div className="divide-y divide-gray-200">
//                 {filteredPatients.map(patient => (
//                   <div key={patient._id} className="p-6 hover:bg-gray-50 transition-colors">
//                     <div className="flex justify-between items-start">
//                       <div className="flex-1">
//                         <div className="flex items-center space-x-3 mb-2">
//                           <h3 className="text-lg font-semibold text-gray-900">
//                             {patient.user?.name || 'Unknown Patient'}
//                           </h3>
//                           <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
//                             ID: {patient.patientId}
//                           </span>
//                           {patient.user?.isActive ? (
//                             <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
//                               Active
//                             </span>
//                           ) : (
//                             <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
//                               Inactive
//                             </span>
//                           )}
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
//                           <div>
//                             <strong>Email:</strong> {patient.user?.email || 'N/A'}
//                           </div>
//                           <div>
//                             <strong>Phone:</strong> {patient.user?.phone || 'N/A'}
//                           </div>
//                           <div>
//                             <strong>Joined:</strong> {formatDate(patient.user?.createdAt)}
//                           </div>
//                         </div>

//                         {/* View History Button */}
//                         <button
//                           onClick={() => fetchPatientHistory(patient.user?._id)}
//                           className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mt-4"
//                         >
//                           <FileText className="h-4 w-4 mr-2" />
//                           View Medical History
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* History Modal */}
//       {showHistoryModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
//             <div className="flex justify-between items-center p-6 border-b border-gray-200">
//               <h2 className="text-2xl font-bold text-gray-900">
//                 Medical History
//               </h2>
//               <button
//                 onClick={() => setShowHistoryModal(false)}
//                 className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             <div className="overflow-y-auto max-h-[70vh] p-6">
//               {patientHistory.length === 0 ? (
//                 <div className="text-center py-8">
//                   <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//                   <p className="text-gray-600">No medical history found</p>
//                 </div>
//               ) : (
//                 <div className="space-y-6">
//                   {patientHistory.map(record => (
//                     <div key={record._id} className="border border-gray-200 rounded-lg p-6">
//                       <div className="flex justify-between items-start mb-4">
//                         <div>
//                           <h3 className="text-lg font-semibold text-gray-900">
//                             {formatDate(record.createdAt)}
//                           </h3>
//                           <p className="text-sm text-gray-600">
//                             Doctor: {record.doctor?.name || 'Unknown Doctor'}
//                           </p>
//                         </div>
//                         {record.diagnosis && (
//                           <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
//                             {record.diagnosis}
//                           </span>
//                         )}
//                       </div>

//                       {/* Display record details */}
//                       <div className="space-y-3">
//                         {record.vitals && Object.keys(record.vitals).length > 0 && (
//                           <div>
//                             <h4 className="font-semibold text-gray-700 mb-2">Vitals:</h4>
//                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
//                               {record.vitals.bloodPressure && (
//                                 <div>BP: {record.vitals.bloodPressure}</div>
//                               )}
//                               {record.vitals.temperature && (
//                                 <div>Temp: {record.vitals.temperature}°C</div>
//                               )}
//                               {record.vitals.heartRate && (
//                                 <div>HR: {record.vitals.heartRate}bpm</div>
//                               )}
//                               {record.vitals.weight && (
//                                 <div>Weight: {record.vitals.weight}kg</div>
//                               )}
//                             </div>
//                           </div>
//                         )}

//                         {record.symptoms && record.symptoms.length > 0 && (
//                           <div>
//                             <h4 className="font-semibold text-gray-700 mb-2">Symptoms:</h4>
//                             <div className="flex flex-wrap gap-2">
//                               {record.symptoms.map((symptom, index) => (
//                                 <span
//                                   key={index}
//                                   className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
//                                 >
//                                   {symptom}
//                                 </span>
//                               ))}
//                             </div>
//                           </div>
//                         )}

//                         {record.treatment && (
//                           <div>
//                             <h4 className="font-semibold text-gray-700 mb-2">Treatment:</h4>
//                             <p className="text-sm text-gray-800">{record.treatment}</p>
//                           </div>
//                         )}

//                         {record.notes && (
//                           <div>
//                             <h4 className="font-semibold text-gray-700 mb-2">Notes:</h4>
//                             <p className="text-sm text-gray-800">{record.notes}</p>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default PatientManagementModal;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, 
  Filter, 
  X, 
  FileText, 
  User, 
  Calendar, 
  Clock, 
  Heart, 
  Thermometer, 
  Activity, 
  Scale,
  AlertCircle,
  ChevronLeft,
  Shield,
  RefreshCw
} from 'lucide-react';

const PatientManagementModal = ({ isOpen, onClose }) => {
  // State for patient list view
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State for patient record view
  const [viewMode, setViewMode] = useState('list');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientRecords, setPatientRecords] = useState([]);
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsError, setRecordsError] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchAllData();
    }
  }, [isOpen]);

  useEffect(() => {
    filterPatients();
  }, [patients, selectedDoctor, searchTerm]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError('');
      await Promise.all([fetchPatients(), fetchDoctors()]);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch only patients (not all users)
  const fetchPatients = async () => {
    try {
      console.log('Fetching patients...');
      
      // Option 1: Use your existing admin route that filters by role
      const { data } = await axios.get('/admin/users', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      // Filter to get only patients
      const patientsOnly = data.filter(user => user.role === 'patient');
      console.log(`Found ${patientsOnly.length} patients`);
      
      setPatients(patientsOnly);
      setFilteredPatients(patientsOnly);
      
    } catch (error) {
      console.error('Error fetching patients:', error);
      setError('Failed to load patients. Please check console for details.');
    }
  };

  // Fetch doctors for filtering
  const fetchDoctors = async () => {
    try {
      const { data } = await axios.get('/admin/doctors', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      let doctorsData = [];
      if (Array.isArray(data)) {
        doctorsData = data;
      } else if (data && Array.isArray(data.doctors)) {
        doctorsData = data.doctors;
      } else if (data && data.data && Array.isArray(data.data)) {
        doctorsData = data.data;
      }
      
      setDoctors(doctorsData);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  // Fetch health records for a specific patient
  const fetchPatientRecords = async (patientId) => {
    try {
      setRecordsLoading(true);
      setRecordsError('');
      
      // Use the doctor route to get patient records
      const { data } = await axios.get(`/doctor/patient/${patientId}/records`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      setPatientRecords(data);
    } catch (error) {
      console.error('Error fetching patient records:', error);
      
      if (error.response?.status === 403) {
        setRecordsError('Access denied. You do not have permission to view these records.');
      } else if (error.response?.status === 404) {
        setRecordsError('No medical records found for this patient.');
      } else {
        setRecordsError('Failed to load patient records. Please try again.');
      }
      
      setPatientRecords([]);
    } finally {
      setRecordsLoading(false);
    }
  };

  const filterPatients = () => {
    let filtered = patients;

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(patient => {
        const name = patient.name || '';
        const email = patient.email || '';
        const patientId = patient.patientId || patient._id || '';
        const phone = patient.phone || '';
        
        return (
          name.toLowerCase().includes(term) ||
          email.toLowerCase().includes(term) ||
          patientId.toLowerCase().includes(term) ||
          phone.toLowerCase().includes(term)
        );
      });
    }

    setFilteredPatients(filtered);
  };

  const handleViewPatientRecord = async (patient) => {
    setSelectedPatient(patient);
    await fetchPatientRecords(patient._id);
    setViewMode('record');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedPatient(null);
    setPatientRecords([]);
    setRecordsError('');
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (e) {
      return 'Invalid Date';
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return 'Invalid Time';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          {viewMode === 'record' ? (
            <div className="flex items-center">
              <button 
                onClick={handleBackToList}
                className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
              >
                <ChevronLeft className="h-5 w-5" />
                Back to Patients
              </button>
              <h2 className="text-2xl font-bold text-gray-900">
                Medical Records for {selectedPatient?.name || 'Unknown Patient'}
              </h2>
            </div>
          ) : (
            <div className="flex items-center">
              <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
              <button
                onClick={fetchAllData}
                className="ml-4 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full"
                title="Refresh data"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
          )}
          
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-6 mt-4 rounded">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Patient List View */}
        {viewMode === 'list' && (
          <>
            {/* Filters */}
            <div className="p-6 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search patients by name, email, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="text-sm text-gray-600 flex items-center">
                  Showing {filteredPatients.length} of {patients.length} patients
                </div>
              </div>
            </div>

            {/* Patients List */}
            <div className="overflow-y-auto max-h-[60vh]">
              {loading ? (
                <div className="p-8 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading patients...</p>
                </div>
              ) : filteredPatients.length === 0 ? (
                <div className="p-8 text-center">
                  <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    {patients.length === 0 ? 'No patients found in system' : 'No patients match your search'}
                  </p>
                  <button
                    onClick={fetchAllData}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {filteredPatients.map(patient => (
                    <div key={patient._id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {patient.name || 'Unknown Patient'}
                            </h3>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              ID: {patient.patientId || patient._id}
                            </span>
                            {patient.isActive ? (
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                Active
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                Inactive
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                            <div>
                              <strong>Email:</strong> {patient.email || 'N/A'}
                            </div>
                            <div>
                              <strong>Phone:</strong> {patient.phone || 'N/A'}
                            </div>
                            <div>
                              <strong>Joined:</strong> {formatDate(patient.createdAt)}
                            </div>
                          </div>

                          {/* View History Button */}
                          <button
                            onClick={() => handleViewPatientRecord(patient)}
                            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mt-4"
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            View Medical History
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Patient Record View */}
        {viewMode === 'record' && (
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            {recordsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-500 mt-4">Loading medical records...</p>
              </div>
            ) : recordsError ? (
              <div className="text-center py-8">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-yellow-400 mr-2" />
                    <p className="text-yellow-700">{recordsError}</p>
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Patient Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{selectedPatient?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Patient ID</p>
                      <p className="font-medium">{selectedPatient?.patientId || selectedPatient?._id || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{selectedPatient?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{selectedPatient?.phone || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <p className="font-medium">
                        {selectedPatient?.isActive ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date Joined</p>
                      <p className="font-medium">{formatDate(selectedPatient?.createdAt)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : patientRecords.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No medical records found</p>
                <p className="text-gray-400 text-sm mt-2">
                  This patient doesn't have any health records yet.
                </p>
                
                <div className="border border-gray-200 rounded-xl p-6 mt-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Patient Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{selectedPatient?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Patient ID</p>
                      <p className="font-medium">{selectedPatient?.patientId || selectedPatient?._id || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{selectedPatient?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{selectedPatient?.phone || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {patientRecords.map((record) => (
                  <div key={record._id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center">
                        <div className="bg-blue-100 p-2 rounded-lg mr-3">
                          <Calendar className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            Visit on {formatDate(record.createdAt)}
                          </h3>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <Clock className="h-4 w-4 mr-1" />
                            {formatTime(record.createdAt)}
                            {record.doctor?.name && (
                              <>
                                <span className="mx-2">•</span>
                                <User className="h-4 w-4 mr-1" />
                                Dr. {record.doctor.name}
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Diagnosis Section */}
                    {record.diagnosis && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                          <FileText className="h-4 w-4 mr-1 text-blue-500" />
                          Diagnosis
                        </h4>
                        <p className="text-gray-800 bg-blue-50 p-3 rounded-lg">{record.diagnosis}</p>
                      </div>
                    )}
                    
                    {/* Treatment Section */}
                    {record.treatment && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                          <Activity className="h-4 w-4 mr-1 text-green-500" />
                          Treatment
                        </h4>
                        <p className="text-gray-800 bg-green-50 p-3 rounded-lg">{record.treatment}</p>
                      </div>
                    )}
                    
                    {/* Vitals Section */}
                    {record.vitals && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Heart className="h-4 w-4 mr-1 text-red-500" />
                          Vitals
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {record.vitals.bloodPressure && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-xs text-gray-500 flex items-center">
                                <Activity className="h-3 w-3 mr-1" />
                                Blood Pressure
                              </p>
                              <p className="text-sm font-medium">{record.vitals.bloodPressure}</p>
                            </div>
                          )}
                          {record.vitals.temperature && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-xs text-gray-500 flex items-center">
                                <Thermometer className="h-3 w-3 mr-1" />
                                Temperature
                              </p>
                              <p className="text-sm font-medium">{record.vitals.temperature}°F</p>
                            </div>
                          )}
                          {record.vitals.heartRate && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-xs text-gray-500 flex items-center">
                                <Heart className="h-3 w-3 mr-1" />
                                Heart Rate
                              </p>
                              <p className="text-sm font-medium">{record.vitals.heartRate} bpm</p>
                            </div>
                          )}
                          {record.vitals.weight && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-xs text-gray-500 flex items-center">
                                <Scale className="h-3 w-3 mr-1" />
                                Weight
                              </p>
                              <p className="text-sm font-medium">{record.vitals.weight} kg</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {/* Medications Section */}
                    {record.medications && record.medications.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                          <Activity className="h-4 w-4 mr-1 text-purple-500" />
                          Medications
                        </h4>
                        <div className="space-y-2">
                          {record.medications.map((med, idx) => (
                            <div key={idx} className="bg-purple-50 p-3 rounded-lg">
                              <div className="flex justify-between items-start">
                                <span className="font-medium text-purple-800">{med.name}</span>
                                <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                                  {med.dosage}
                                </span>
                              </div>
                              <div className="text-sm text-gray-600 mt-1">
                                {med.frequency} for {med.duration}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Notes Section */}
                    {record.notes && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                          <FileText className="h-4 w-4 mr-1 text-gray-500" />
                          Notes
                        </h4>
                        <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{record.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientManagementModal;