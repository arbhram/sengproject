// import React, { useState, useEffect } from 'react';
// import { Formik, Form, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
// import { X } from 'lucide-react';
// import axios from 'axios';

// const AppointmentForm = ({ onClose, onSuccess }) => {
//   const [doctors, setDoctors] = useState([]);

//   useEffect(() => {
//     fetchDoctors();
//   }, []);

//   const fetchDoctors = async () => {
//     try {
//       const { data } = await axios.get('/appointment/doctors');
//       setDoctors(data);
//     } catch (error) {
//       console.error('Error fetching doctors:', error);
//     }
//   };

//   const validationSchema = Yup.object({
//     doctorId: Yup.string().required('Please select a doctor'),
//     date: Yup.date().min(new Date(), 'Cannot book past dates').required('Required'),
//     timeSlot: Yup.string().required('Required'),
//     type: Yup.string().required('Required'),
//     reason: Yup.string().required('Please describe your reason for visit')
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       await axios.post('/appointment', values);
//       onSuccess();
//     } catch (error) {
//       console.error('Error booking appointment:', error);
//       alert('Failed to book appointment: ' + (error.response?.data?.message || error.message));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const timeSlots = [
//     '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
//     '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
//   ];

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         <Formik
//           initialValues={{
//             doctorId: '',
//             date: '',
//             timeSlot: '',
//             type: 'consultation',
//             reason: ''
//           }}
//           validationSchema={validationSchema}
//           onSubmit={handleSubmit}
//         >
//           {({ isSubmitting }) => (
//             <Form className="space-y-4">
//               <div>
//                 <Field as="select" name="doctorId" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
//                   <option value="">Select Doctor</option>
//                   {doctors.map(doctor => (
//                     <option key={doctor._id} value={doctor._id}>
//                       Dr. {doctor.name} - {doctor.profile?.specialization || 'General Practitioner'}
//                     </option>
//                   ))}
//                 </Field>
//                 <ErrorMessage name="doctorId" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="date"
//                   name="date"
//                   min={new Date().toISOString().split('T')[0]}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="date" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field as="select" name="timeSlot" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
//                   <option value="">Select Time</option>
//                   {timeSlots.map(time => (
//                     <option key={time} value={time}>{time}</option>
//                   ))}
//                 </Field>
//                 <ErrorMessage name="timeSlot" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field as="select" name="type" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
//                   <option value="consultation">Consultation</option>
//                   <option value="follow-up">Follow-up</option>
//                   <option value="emergency">Emergency</option>
//                 </Field>
//                 <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   as="textarea"
//                   name="reason"
//                   placeholder="Describe your reason for visit..."
//                   rows={4}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//                 />
//                 <ErrorMessage name="reason" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div className="flex space-x-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition duration-200"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
//                 >
//                   {isSubmitting ? 'Booking...' : 'Book Appointment'}
//                 </button>
//               </div>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// };

// export default AppointmentForm;








// import React, { useState, useEffect } from 'react';
// import { Formik, Form, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
// import { X, Calendar, Clock, User, Star, Award, ChevronLeft, ChevronRight } from 'lucide-react';
// import axios from 'axios';

// const AppointmentForm = ({ onClose, onSuccess }) => {
//   const [doctors, setDoctors] = useState([]);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [view, setView] = useState('browse'); // 'browse' or 'book'
//   const [selectedDate, setSelectedDate] = useState('');
//   const [availableSlots, setAvailableSlots] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [bookingLoading, setBookingLoading] = useState(false);

//   useEffect(() => {
//     fetchDoctors();
//   }, []);

//   const fetchDoctors = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/appointment/doctors');
//       setDoctors(data);
//     } catch (error) {
//       console.error('Error fetching doctors:', error);
//       alert('Failed to load doctors: ' + (error.response?.data?.message || error.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDoctorSelect = (doctor) => {
//     setSelectedDoctor(doctor);
//     setView('book');
//   };

//   const handleBackToBrowse = () => {
//     setSelectedDoctor(null);
//     setView('browse');
//     setSelectedDate('');
//     setAvailableSlots([]);
//   };

//   const handleDateSelect = async (date) => {
//     setSelectedDate(date);
    
//     if (selectedDoctor) {
//       try {
//         // Call API to get available slots for the selected doctor and date
//         const { data } = await axios.get(`/appointment/availability/${selectedDoctor._id}?date=${date}`);
//         setAvailableSlots(data.availableSlots || []);
//       } catch (error) {
//         console.error('Error fetching availability:', error);
//         setAvailableSlots([]);
//         alert('Failed to load available time slots');
//       }
//     }
//   };

//   const validationSchema = Yup.object({
//     doctorId: Yup.string().required('Please select a doctor'),
//     date: Yup.date().min(new Date(), 'Cannot book past dates').required('Required'),
//     timeSlot: Yup.string().required('Required'),
//     type: Yup.string().required('Required'),
//     reason: Yup.string().required('Please describe your reason for visit')
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       setBookingLoading(true);
//       await axios.post('/appointment', values);
//       onSuccess();
//     } catch (error) {
//       console.error('Error booking appointment:', error);
//       alert('Failed to book appointment: ' + (error.response?.data?.message || error.message));
//     } finally {
//       setSubmitting(false);
//       setBookingLoading(false);
//     }
//   };

//   // Render doctor browsing view
//   const renderBrowseView = () => (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">Select a Doctor</h2>
      
//       {loading ? (
//         <div className="text-center py-12">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//           <p className="mt-4 text-gray-600">Loading doctors...</p>
//         </div>
//       ) : doctors.length === 0 ? (
//         <div className="text-center py-12 bg-gray-50 rounded-lg">
//           <p className="text-gray-600">No doctors available at the moment.</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {doctors.map(doctor => (
//             <div key={doctor._id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleDoctorSelect(doctor)}>
//               <div className="flex items-start space-x-4">
//                 <div className="flex-shrink-0">
//                   {doctor.image ? (
//                     <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover" />
//                   ) : (
//                     <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
//                       <User className="h-8 w-8 text-blue-600" />
//                     </div>
//                   )}
//                 </div>
                
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-gray-800">Dr. {doctor.name}</h3>
//                   <p className="text-blue-600 font-medium">{doctor.profile?.specialization || 'General Practitioner'}</p>
                  
//                   <div className="mt-2 space-y-1 text-sm text-gray-600">
//                     {doctor.profile?.qualification && (
//                       <p className="flex items-center">
//                         <Award className="h-4 w-4 mr-2" />
//                         {doctor.profile.qualification}
//                       </p>
//                     )}
                    
//                     {doctor.profile?.experience && (
//                       <p>{doctor.profile.experience} years of experience</p>
//                     )}
                    
//                     {doctor.profile?.consultationFee && (
//                       <p className="font-medium">Consultation: ${doctor.profile.consultationFee}</p>
//                     )}
//                   </div>
                  
//                   {doctor.profile?.availability && doctor.profile.availability.length > 0 && (
//                     <div className="mt-4">
//                       <h4 className="font-medium text-gray-700 mb-2 flex items-center">
//                         <Clock className="h-4 w-4 mr-2" />
//                         Availability
//                       </h4>
//                       <div className="flex flex-wrap gap-2">
//                         {doctor.profile.availability.map((slot, index) => (
//                           <div key={index} className="bg-blue-50 px-3 py-1 rounded-full text-xs text-blue-700">
//                             {slot.day}: {slot.startTime} - {slot.endTime}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               <div className="mt-4 pt-4 border-t border-gray-100">
//                 <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
//                   Book Appointment
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   // Render booking form view
//   const renderBookingView = () => (
//     <div className="space-y-6">
//       <div className="flex items-center mb-4">
//         <button 
//           onClick={handleBackToBrowse}
//           className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
//         >
//           <ChevronLeft className="h-5 w-5" />
//           Back
//         </button>
//         <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
//       </div>
      
//       {/* Doctor Info Card */}
//       {selectedDoctor && (
//         <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 mb-6">
//           <h3 className="font-semibold text-blue-800 mb-2">Selected Doctor</h3>
//           <div className="flex items-center">
//             {selectedDoctor.image ? (
//               <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-12 h-12 rounded-full object-cover mr-3" />
//             ) : (
//               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
//                 <User className="h-6 w-6 text-blue-600" />
//               </div>
//             )}
//             <div>
//               <p className="font-medium">Dr. {selectedDoctor.name}</p>
//               <p className="text-blue-700">{selectedDoctor.profile?.specialization || 'General Practitioner'}</p>
//             </div>
//           </div>
//         </div>
//       )}
      
//       <Formik
//         initialValues={{
//           doctorId: selectedDoctor?._id || '',
//           date: '',
//           timeSlot: '',
//           type: 'consultation',
//           reason: ''
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         {({ isSubmitting, setFieldValue, values }) => (
//           <Form className="space-y-6">
//             <Field type="hidden" name="doctorId" value={selectedDoctor?._id || ''} />
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Date Selection */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Date</label>
//                 <Field
//                   type="date"
//                   name="date"
//                   min={new Date().toISOString().split('T')[0]}
//                   onChange={(e) => {
//                     setFieldValue('date', e.target.value);
//                     setFieldValue('timeSlot', '');
//                     handleDateSelect(e.target.value);
//                   }}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="date" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               {/* Appointment Type */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Type</label>
//                 <Field as="select" 
//                   name="type" 
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="consultation">Consultation</option>
//                   <option value="follow-up">Follow-up</option>
//                   <option value="emergency">Emergency</option>
//                   <option value="check-up">Routine Check-up</option>
//                 </Field>
//                 <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
//               </div>
//             </div>

//             {/* Time Slot Selection */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Available Time Slots</label>
//               {!values.date ? (
//                 <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-600">
//                   Please select a date first to see available time slots
//                 </div>
//               ) : availableSlots.length === 0 ? (
//                 <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
//                   No available time slots for this date. Please select another date.
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                   {availableSlots.map(time => (
//                     <button
//                       key={time}
//                       type="button"
//                       onClick={() => setFieldValue('timeSlot', time)}
//                       className={`p-3 rounded-lg text-center font-medium transition-colors ${
//                         values.timeSlot === time
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                       }`}
//                     >
//                       {time}
//                     </button>
//                   ))}
//                 </div>
//               )}
//               <Field type="hidden" name="timeSlot" />
//               <ErrorMessage name="timeSlot" component="div" className="text-red-500 text-sm mt-1" />
//             </div>

//             {/* Reason for Visit */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Visit</label>
//               <Field
//                 as="textarea"
//                 name="reason"
//                 placeholder="Please describe your symptoms or reason for appointment..."
//                 rows={4}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//               />
//               <ErrorMessage name="reason" component="div" className="text-red-500 text-sm mt-1" />
//             </div>

//             {/* Action Buttons */}
//             <div className="flex space-x-4 pt-4">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={isSubmitting || bookingLoading || !values.timeSlot}
//                 className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
//               >
//                 {bookingLoading ? 'Booking...' : 'Book Appointment'}
//               </button>
//             </div>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-800">
//             {view === 'browse' ? 'Book an Appointment' : 'Complete Your Booking'}
//           </h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700 rounded-full p-1 hover:bg-gray-100">
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         {view === 'browse' ? renderBrowseView() : renderBookingView()}
//       </div>
//     </div>
//   );
// };

// export default AppointmentForm;

import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { X, Calendar, Clock, User, Award, ChevronLeft } from 'lucide-react';
import axios from 'axios';

const AppointmentForm = ({ onClose, onSuccess }) => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [view, setView] = useState('browse');
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const { data } = await axios.get('/appointment/doctors', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        alert('Failed to load doctors: ' + data.message);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      alert('Failed to load doctors: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const getAvailableDays = (doctor) => {
    if (!doctor?.profile?.availability) return [];
    
    const availableDays = doctor.profile.availability.map(slot => slot.day.toLowerCase());
    const daysMap = {
      'sunday': 0, 'monday': 1, 'tuesday': 2, 'wednesday': 3,
      'thursday': 4, 'friday': 5, 'saturday': 6
    };
    
    const next30Days = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
      
      if (availableDays.includes(dayName)) {
        next30Days.push(new Date(date));
      }
    }
    
    return next30Days;
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setView('book');
  };

  const handleBackToBrowse = () => {
    setSelectedDoctor(null);
    setView('browse');
    setSelectedDate('');
    setAvailableSlots([]);
  };

  const handleDateSelect = async (date) => {
    setSelectedDate(date);
    
    if (selectedDoctor) {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`/appointment/availability/${selectedDoctor._id}?date=${date}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data.success) {
          setAvailableSlots(response.data.availableSlots || []);
        } else {
          alert('Failed to load availability: ' + response.data.message);
        }
      } catch (error) {
        console.error('Error fetching availability:', error);
        setAvailableSlots([]);
        alert('Failed to load available time slots');
      }
    }
  };

  const validationSchema = Yup.object({
    doctorId: Yup.string().required('Please select a doctor'),
    date: Yup.date().min(new Date(), 'Cannot book past dates').required('Required'),
    timeSlot: Yup.string().required('Required'),
    type: Yup.string().required('Required'),
    reason: Yup.string().required('Please describe your reason for visit')
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setBookingLoading(true);
      const token = localStorage.getItem('token');
      
      // Check if the slot is still available
      const availabilityResponse = await axios.get(
        `/appointment/check-slot/${values.doctorId}?date=${values.date}&time=${values.timeSlot}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (!availabilityResponse.data.available) {
        alert('This time slot has been booked by someone else. Please select another slot.');
        handleDateSelect(values.date);
        return;
      }
      
      const response = await axios.post('/appointment', values, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        onSuccess();
        onClose();
      } else {
        alert('Failed to book appointment: ' + response.data.message);
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Failed to book appointment: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
      setBookingLoading(false);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const renderDoctorAvailability = (doctor) => {
    const availableDays = getAvailableDays(doctor);
    
    return (
      <div className="mt-3">
        <h4 className="font-medium text-gray-700 mb-2 flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          Available Days (Next 30 days)
        </h4>
        <div className="flex flex-wrap gap-1">
          {availableDays.slice(0, 7).map((date, index) => (
            <div key={index} className="bg-green-50 px-2 py-1 rounded text-xs text-green-700 border border-green-200">
              {formatDate(date)}
            </div>
          ))}
          {availableDays.length > 7 && (
            <div className="text-xs text-gray-500 ml-1">
              +{availableDays.length - 7} more days
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBrowseView = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Select a Doctor</h2>
      
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading doctors...</p>
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No doctors available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map(doctor => (
            <div key={doctor._id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleDoctorSelect(doctor)}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-800">Dr. {doctor.name}</h3>
                  <p className="text-blue-600 font-medium">{doctor.specialization || 'General Practitioner'}</p>
                  
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    {doctor.profile?.qualification && (
                      <p className="flex items-center">
                        <Award className="h-4 w-4 mr-2" />
                        {doctor.profile.qualification}
                      </p>
                    )}
                    
                    {doctor.profile?.experience && (
                      <p>{doctor.profile.experience} years of experience</p>
                    )}
                    
                    {doctor.profile?.consultationFee && (
                      <p className="font-medium">Consultation: ${doctor.profile.consultationFee}</p>
                    )}
                  </div>
                  
                  {renderDoctorAvailability(doctor)}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderBookingView = () => (
    <div className="space-y-6">
      <div className="flex items-center mb-4">
        <button 
          onClick={handleBackToBrowse}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <ChevronLeft className="h-5 w-5" />
          Back
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
      </div>
      
      {selectedDoctor && (
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">Selected Doctor</h3>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <User className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="font-medium">Dr. {selectedDoctor.name}</p>
              <p className="text-blue-700">{selectedDoctor.specialization || 'General Practitioner'}</p>
            </div>
          </div>
        </div>
      )}
      
      <Formik
        initialValues={{
          doctorId: selectedDoctor?._id || '',
          date: '',
          timeSlot: '',
          type: 'consultation',
          reason: ''
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, setFieldValue, values }) => (
          <Form className="space-y-6">
            <Field type="hidden" name="doctorId" value={selectedDoctor?._id || ''} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Date</label>
                <Field
                  type="date"
                  name="date"
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setFieldValue('date', e.target.value);
                    setFieldValue('timeSlot', '');
                    handleDateSelect(e.target.value);
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <ErrorMessage name="date" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Type</label>
                <Field as="select" 
                  name="type" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="consultation">Consultation</option>
                  <option value="follow-up">Follow-up</option>
                  <option value="emergency">Emergency</option>
                  <option value="check-up">Routine Check-up</option>
                </Field>
                <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Time Slots</label>
              {!values.date ? (
                <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-600">
                  Please select a date first to see available time slots
                </div>
              ) : availableSlots.length === 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
                  No available time slots for this date. Please select another date.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {availableSlots.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFieldValue('timeSlot', time)}
                      className={`p-3 rounded-lg text-center font-medium transition-colors ${
                        values.timeSlot === time
                          ? 'bg-blue-600 text-white'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
              <Field type="hidden" name="timeSlot" />
              <ErrorMessage name="timeSlot" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Visit</label>
              <Field
                as="textarea"
                name="reason"
                placeholder="Please describe your symptoms or reason for appointment..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <ErrorMessage name="reason" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || bookingLoading || !values.timeSlot}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
              >
                {bookingLoading ? 'Booking...' : 'Book Appointment'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {view === 'browse' ? 'Book an Appointment' : 'Complete Your Booking'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 rounded-full p-1 hover:bg-gray-100">
            <X className="h-6 w-6" />
          </button>
        </div>

        {view === 'browse' ? renderBrowseView() : renderBookingView()}
      </div>
    </div>
  );
};

export default AppointmentForm;