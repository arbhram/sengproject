// import React from 'react';
// import { Formik, Form, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
// import { X } from 'lucide-react';
// import axios from 'axios';

// const AddDoctorForm = ({ onClose, onSuccess }) => {
//   const validationSchema = Yup.object({
//     name: Yup.string().required('Required'),
//     email: Yup.string().email('Invalid email').required('Required'),
//     password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
//     phone: Yup.string().required('Required'),
//     address: Yup.string().required('Required'),
//     profile: Yup.object({
//       specialization: Yup.string().required('Specialization is required'),
//       experience: Yup.number().required('Experience is required').min(0)
//     })
//   });

//   const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
//     try {
//       await axios.post('/admin/doctor', values);
//       onSuccess();
//     } catch (error) {
//       setFieldError('email', error.response?.data?.message || 'Failed to add doctor');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const specializations = [
//     'Cardiology', 'Dermatology', 'Emergency Medicine', 'Family Medicine',
//     'Internal Medicine', 'Neurology', 'Orthopedics', 'Pediatrics',
//     'Psychiatry', 'Radiology', 'Surgery', 'Urology'
//   ];

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-800">Add New Doctor</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         <Formik
//           initialValues={{
//             name: '',
//             email: '',
//             password: '',
//             phone: '',
//             address: '',
//             profile: {
//               specialization: '',
//               experience: ''
//             }
//           }}
//           validationSchema={validationSchema}
//           onSubmit={handleSubmit}
//         >
//           {({ isSubmitting }) => (
//             <Form className="space-y-4">
//               <div>
//                 <Field
//                   type="text"
//                   name="name"
//                   placeholder="Doctor's Full Name"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="email"
//                   name="email"
//                   placeholder="Email"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="password"
//                   name="password"
//                   placeholder="Password"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="tel"
//                   name="phone"
//                   placeholder="Phone Number"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="text"
//                   name="address"
//                   placeholder="Address"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="address" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field as="select" name="profile.specialization" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
//                   <option value="">Select Specialization</option>
//                   {specializations.map(spec => (
//                     <option key={spec} value={spec}>{spec}</option>
//                   ))}
//                 </Field>
//                 <ErrorMessage name="profile.specialization" component="div" className="text-red-500 text-sm mt-1" />
//               </div>

//               <div>
//                 <Field
//                   type="number"
//                   name="profile.experience"
//                   placeholder="Years of Experience"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 />
//                 <ErrorMessage name="profile.experience" component="div" className="text-red-500 text-sm mt-1" />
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
//                   className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 disabled:opacity-50"
//                 >
//                   {isSubmitting ? 'Adding...' : 'Add Doctor'}
//                 </button>
//               </div>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// };

// export default AddDoctorForm;

import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import * as Yup from 'yup';
import { X, Plus, Trash2, Clock } from 'lucide-react';
import axios from 'axios';

const AddDoctorForm = ({ onClose, onSuccess }) => {
  const [showAvailability, setShowAvailability] = useState(false);
  
  const validationSchema = Yup.object({
    name: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
    phone: Yup.string().required('Required'),
    address: Yup.string().required('Required'),
    profile: Yup.object({
      specialization: Yup.string().required('Specialization is required'),
      experience: Yup.number().required('Experience is required').min(0),
      qualification: Yup.string().required('Qualification is required'),
      consultationFee: Yup.number().min(0, 'Fee cannot be negative').required('Consultation fee is required')
    }),
    availability: Yup.array().of(
      Yup.object().shape({
        day: Yup.string().required('Day is required'),
        startTime: Yup.string().required('Start time is required'),
        endTime: Yup.string().required('End time is required')
          .test('is-greater', 'End time must be after start time', function(endTime) {
            const { startTime } = this.parent;
            if (!startTime || !endTime) return true;
            
            const start = new Date(`2000-01-01T${startTime}`);
            const end = new Date(`2000-01-01T${endTime}`);
            return end > start;
          })
      })
    )
  });

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      await axios.post('/admin/doctor', values);
      onSuccess();
    } catch (error) {
      setFieldError('email', error.response?.data?.message || 'Failed to add doctor');
    } finally {
      setSubmitting(false);
    }
  };

  const specializations = [
    'Cardiology', 'Dermatology', 'Emergency Medicine', 'Family Medicine',
    'Internal Medicine', 'Neurology', 'Orthopedics', 'Pediatrics',
    'Psychiatry', 'Radiology', 'Surgery', 'Urology'
  ];

  const daysOfWeek = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 
    'Friday', 'Saturday', 'Sunday'
  ];

  const timeOptions = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeOptions.push(timeString);
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Add New Doctor</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 rounded-full p-1 hover:bg-gray-100">
            <X className="h-6 w-6" />
          </button>
        </div>

        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            phone: '',
            address: '',
            profile: {
              specialization: '',
              qualification: '',
              experience: '',
              consultationFee: ''
            },
            availability: []
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, values }) => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Field
                    type="text"
                    name="name"
                    placeholder="Doctor's Full Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div className="md:col-span-2">
                  <Field
                    type="text"
                    name="address"
                    placeholder="Clinic Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="address" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field as="select" name="profile.specialization" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option value="">Select Specialization</option>
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </Field>
                  <ErrorMessage name="profile.specialization" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="text"
                    name="profile.qualification"
                    placeholder="Qualifications (e.g., MD, MBBS)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="profile.qualification" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="number"
                    name="profile.experience"
                    placeholder="Years of Experience"
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="profile.experience" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    type="number"
                    name="profile.consultationFee"
                    placeholder="Consultation Fee ($)"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <ErrorMessage name="profile.consultationFee" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              {/* Availability Section */}
              <div className="border-t pt-4 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-purple-600" />
                    Availability Schedule
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAvailability(!showAvailability)}
                    className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                  >
                    {showAvailability ? 'Hide Schedule' : 'Set Availability'}
                  </button>
                </div>

                {showAvailability && (
                  <FieldArray name="availability">
                    {({ push, remove }) => (
                      <div className="space-y-4">
                        {values.availability && values.availability.length > 0 ? (
                          values.availability.map((slot, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start p-4 bg-gray-50 rounded-lg">
                              <div className="md:col-span-4">
                                <Field
                                  as="select"
                                  name={`availability.${index}.day`}
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                >
                                  <option value="">Select Day</option>
                                  {daysOfWeek.map(day => (
                                    <option key={day} value={day}>{day}</option>
                                  ))}
                                </Field>
                                <ErrorMessage name={`availability.${index}.day`} component="div" className="text-red-500 text-sm mt-1" />
                              </div>

                              <div className="md:col-span-3">
                                <Field
                                  as="select"
                                  name={`availability.${index}.startTime`}
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                >
                                  <option value="">Start Time</option>
                                  {timeOptions.map(time => (
                                    <option key={`start-${time}`} value={time}>{time}</option>
                                  ))}
                                </Field>
                                <ErrorMessage name={`availability.${index}.startTime`} component="div" className="text-red-500 text-sm mt-1" />
                              </div>

                              <div className="md:col-span-3">
                                <Field
                                  as="select"
                                  name={`availability.${index}.endTime`}
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                >
                                  <option value="">End Time</option>
                                  {timeOptions.map(time => (
                                    <option key={`end-${time}`} value={time}>{time}</option>
                                  ))}
                                </Field>
                                <ErrorMessage name={`availability.${index}.endTime`} component="div" className="text-red-500 text-sm mt-1" />
                              </div>

                              <div className="md:col-span-2 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => remove(index)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                                >
                                  <Trash2 className="h-5 w-5" />
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6 bg-gray-50 rounded-lg">
                            <p className="text-gray-500">No availability slots added yet.</p>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => push({ day: '', startTime: '', endTime: '' })}
                          className="flex items-center text-purple-600 hover:text-purple-800 font-medium"
                        >
                          <Plus className="h-5 w-5 mr-1" />
                          Add Time Slot
                        </button>
                      </div>
                    )}
                  </FieldArray>
                )}
              </div>

              <div className="flex space-x-4 pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-200 disabled:opacity-50"
                >
                  {isSubmitting ? 'Adding Doctor...' : 'Add Doctor'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddDoctorForm;