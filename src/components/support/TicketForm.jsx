import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';
import AlertMessage from '../common/AlertMessage';

const TicketSchema = Yup.object().shape({
  subject: Yup.string().required('Subject is required'),
  description: Yup.string().required('Description is required'),
  category: Yup.string().required('Category is required'),
  priority: Yup.string().required('Priority is required')
});

const TicketForm = ({ onSuccess }) => {
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await api.post('/support/tickets', values);
      setAlert({ type: 'success', message: 'Support ticket created successfully!' });
      resetForm();
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to create ticket' 
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Create Support Ticket</h3>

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
          subject: '',
          description: '',
          category: '',
          priority: 'medium'
        }}
        validationSchema={TicketSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Subject</label>
              <Field
                name="subject"
                className="input-field mt-1"
                placeholder="Brief description of your issue"
              />
              <ErrorMessage name="subject" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <Field as="select" name="category" className="input-field mt-1">
                <option value="">Select category</option>
                <option value="general">General Health</option>
                <option value="mental-health">Mental Health</option>
                <option value="technical">Technical Support</option>
                <option value="billing">Billing</option>
                <option value="other">Other</option>
              </Field>
              <ErrorMessage name="category" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Priority</label>
              <Field as="select" name="priority" className="input-field mt-1">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Field>
              <ErrorMessage name="priority" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <Field
                as="textarea"
                name="description"
                rows="4"
                className="input-field mt-1"
                placeholder="Describe your issue in detail..."
              />
              <ErrorMessage name="description" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary flex justify-center items-center"
            >
              {isSubmitting ? <LoadingSpinner size="small" /> : 'Create Ticket'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default TicketForm;