// import React, { useState, useEffect } from 'react';
// import Header from '../components/common/Header';
// import Sidebar from '../components/common/SideBar';
// import AppointmentCard from '../components/dashboard/AppointmentCard';
// import AppointmentForm from '../components/forms/AppointmentForm';
// import LoadingSpinner from '../components/common/LoadingSpinner';
// import { FiPlus } from 'react-icons/fi';
// import api from '../utils/api';

// const Appointments = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [appointments, setAppointments] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const response = await api.get('/appointments');
//       setAppointments(response.data);
//     } catch (error) {
//       console.error('Error fetching appointments:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAppointmentBooked = () => {
//     setShowForm(false);
//     fetchAppointments();
//   };

//   return (
//     <div className="flex h-screen bg-gray-50">
//       <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <Header toggleSidebar={() => setSidebarOpen(true)} />
        
//         <main className="flex-1 overflow-y-auto p-6">
//           <div className="max-w-4xl mx-auto">
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
//               <button
//                 onClick={() => setShowForm(true)}
//                 className="btn-primary flex items-center space-x-2"
//               >
//                 <FiPlus className="h-4 w-4" />
//                 <span>Book Appointment</span>
//               </button>
//             </div>

//             {showForm && (
//               <div className="mb-6">
//                 <AppointmentForm
//                   onSuccess={handleAppointmentBooked}
//                   onCancel={() => setShowForm(false)}
//                 />
//               </div>
//             )}

//             {loading ? (
//               <div className="flex justify-center py-8">
//                 <LoadingSpinner size="large" />
//               </div>
//             ) : appointments.length > 0 ? (
//               <div className="space-y-4">
//                 {appointments.map((appointment) => (
//                   <AppointmentCard key={appointment._id} appointment={appointment} />
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <p className="text-gray-500">No appointments found</p>
//                 <button
//                   onClick={() => setShowForm(true)}
//                   className="btn-primary mt-4"
//                 >
//                   Book Your First Appointment
//                 </button>
//               </div>
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Appointments;

import React, { useState, useEffect } from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/SideBar';
import AppointmentCard from '../components/dashboard/AppointmentCard';
import AppointmentForm from '../components/forms/AppointmentForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiPlus, FiCalendar } from 'react-icons/fi';
import api from '../utils/api';

const Appointments = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/appointments');
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAppointmentBooked = () => {
    setShowForm(false);
    fetchAppointments();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                  <FiCalendar className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Appointments</h1>
                  <p className="text-sm text-gray-500">Manage your scheduled appointments</p>
                </div>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg flex items-center space-x-2 transition-colors duration-200 shadow-sm"
              >
                <FiPlus className="h-5 w-5" />
                <span>Book Appointment</span>
              </button>
            </div>

            {showForm && (
              <div className="mb-8 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <AppointmentForm
                  onSuccess={handleAppointmentBooked}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 bg-white rounded-xl shadow-sm">
                <LoadingSpinner size="large" />
                <p className="mt-4 text-gray-500">Loading appointments...</p>
              </div>
            ) : appointments.length > 0 ? (
              <div className="space-y-5">
                {appointments.map((appointment) => (
                  <AppointmentCard 
                    key={appointment._id} 
                    appointment={appointment} 
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100" 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                <div className="mx-auto w-24 h-24 flex items-center justify-center bg-indigo-100 rounded-full mb-5">
                  <FiCalendar className="h-10 w-10 text-indigo-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No appointments yet</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  You haven't booked any appointments yet. Schedule your first appointment to get started.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-5 rounded-lg inline-flex items-center space-x-2 transition-colors duration-200 shadow-sm"
                >
                  <FiPlus className="h-5 w-5" />
                  <span>Book Your First Appointment</span>
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Appointments;