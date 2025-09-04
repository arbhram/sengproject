import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner';
import AlertMessage from '../common/AlertMessage';

const RegistrationSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too Short!').required('Required'),
  phone: Yup.string().required('Required'),
  dateOfBirth: Yup.date().required('Required'),
  gender: Yup.string().required('Required'),
});

const PatientRegistration = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (values, { setSubmitting }) => {
    const result = await register({ ...values, role: 'patient' });
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    setSubmitting(false);
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">Patient Registration</h2>
      
      {error && <AlertMessage type="error" message={error} onClose={() => setError('')} />}
      
      <Formik
        initialValues={{
          name: '',
          email: '',
          password: '',
          phone: '',
          address: '',
          dateOfBirth: '',
          gender: '',
        }}
        validationSchema={RegistrationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Field name="name" placeholder="Full Name" className="input-field" />
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field name="email" type="email" placeholder="Email" className="input-field" />
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field name="password" type="password" placeholder="Password" className="input-field" />
              <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field name="phone" placeholder="Phone Number" className="input-field" />
              <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field name="dateOfBirth" type="date" className="input-field" />
              <ErrorMessage name="dateOfBirth" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div>
              <Field as="select" name="gender" className="input-field">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Field>
              <ErrorMessage name="gender" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            
            <div className="md:col-span-2">
              <Field name="address" placeholder="Address" className="input-field" />
            </div>
            
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary"
              >
                {isSubmitting ? <LoadingSpinner size="sm" /> : 'Register'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PatientRegistration;