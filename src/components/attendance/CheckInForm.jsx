import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';
import AlertMessage from '../common/AlertMessage';

const CheckInSchema = Yup.object().shape({
  method: Yup.string().required('Check-in method is required'),
  deviceId: Yup.string().when('method', {
    is: (val) => val === 'biometric' || val === 'rfid',
    then: Yup.string().required('Device ID is required'),
    otherwise: Yup.string()
  })
});

const CheckInForm = ({ appointmentId, onSuccess, onCancel }) => {
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await api.post('/appointments/checkin', {
        appointmentId,
        ...values,
        location: 'Pakenham Hospital - Main Building'
      });
      setAlert({ type: 'success', message: 'Successfully checked in!' });
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Check-in failed' 
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Check-in for Appointment</h3>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          ×
        </button>
      </div>

      {alert && (
        <div className="mb-4">
          <AlertMessage 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        </div>
      )}

      <Formik
        initialValues={{
          method: 'online',
          deviceId: ''
        }}
        validationSchema={CheckInSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, values }) => (
          <Form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Check-in Method</label>
              <Field as="select" name="method" className="input-field mt-1">
                <option value="online">Online Check-in</option>
                <option value="biometric">Biometric Scanner</option>
                <option value="rfid">RFID Card</option>
              </Field>
              <ErrorMessage name="method" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {(values.method === 'biometric' || values.method === 'rfid') && (
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {values.method === 'biometric' ? 'Biometric Device ID' : 'RFID Card Number'}
                </label>
                <Field
                  name="deviceId"
                  className="input-field mt-1"
                  placeholder={`Enter ${values.method === 'biometric' ? 'device ID' : 'card number'}`}
                />
                <ErrorMessage name="deviceId" component="div" className="text-red-500 text-xs mt-1" />
              </div>
            )}

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 flex justify-center items-center"
              >
                {isSubmitting ? <LoadingSpinner size="small" /> : 'Check In'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CheckInForm;