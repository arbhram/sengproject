import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../../utils/api';
import { generateTimeSlots } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';
import AlertMessage from '../common/AlertMessage';

const AppointmentSchema = Yup.object().shape({
  doctorId: Yup.string().required('Required'),
  appointmentDate: Yup.date().min(new Date(), 'Cannot book past dates').required('Required'),
  timeSlot: Yup.string().required('Required'),
  reason: Yup.string().required('Required'),
});

const AppointmentForm = ({ onSuccess }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/appointments/doctors');
      setDoctors(response.data);
    } catch (error) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await api.post('/appointments', values);
      setSuccess('Appointment booked successfully!');
      resetForm();
      onSuccess && onSuccess();
    } catch (error) {
      setError(error.response?.data?.message || 'Booking failed');
    }
    setSubmitting(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Book Appointment</h3>
      
      {error && <AlertMessage type="error" message={error} onClose={() => setError('')} />}
      {success && <AlertMessage type="success" message={success} onClose={() => setSuccess('')} />}
      
      <Formik
        initialValues={{
          doctorId: '',
          appointmentDate: '',
          timeSlot: '',
          reason: '',
        }}
        validationSchema={AppointmentSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <Field as="select" name="doctorId" className="input-field">
                <option value="">Select Doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    Dr. {doctor.user.name} - {doctor.specialization}
                  </option>
                ))}
              </Field>
              <ErrorMessage name="doctorId" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field name="appointmentDate" type="date" className="input-field" />
              <ErrorMessage name="appointmentDate" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field as="select" name="timeSlot" className="input-field">
                <option value="">Select Time</option>
                {generateTimeSlots().map((time) => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </Field>
              <ErrorMessage name="timeSlot" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field
                name="reason"
                as="textarea"
                placeholder="Reason for visit"
                className="input-field h-24 resize-none"
              />
              <ErrorMessage name="reason" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
  <label className="flex items-center">
    <Field
      type="checkbox"
      name="joinWaitlist"
      className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200"
    />
    <span className="ml-2 text-sm text-gray-700">
      Join waitlist if slot is not available
    </span>
  </label>
</div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary"
            >
              {isSubmitting ? <LoadingSpinner size="sm" /> : 'Book Appointment'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AppointmentForm;