import React from 'react';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import * as Yup from 'yup';
import { X, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';

const PatientHealthForm = ({ patient, onClose, onSuccess }) => {
  const validationSchema = Yup.object({
    vitals: Yup.object({
      bloodPressure: Yup.string(),
      temperature: Yup.number(),
      heartRate: Yup.number(),
      weight: Yup.number(),
      height: Yup.number()
    }),
    diagnosis: Yup.string().required('Diagnosis is required'),
    treatment: Yup.string().required('Treatment is required'),
    symptoms: Yup.array().min(1, 'At least one symptom is required')
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await axios.post('/doctor/health-record', {
        ...values,
        patient: patient._id
      });
      onSuccess();
    } catch (error) {
      console.error('Error creating health record:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Health Record - {patient.name}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <Formik
            initialValues={{
              vitals: {
                bloodPressure: '',
                temperature: '',
                heartRate: '',
                weight: '',
                height: ''
              },
              symptoms: [''],
              diagnosis: '',
              treatment: '',
              medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
              notes: '',
              nextVisit: ''
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, values }) => (
              <Form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <h3 className="col-span-2 text-lg font-semibold text-gray-800 border-b pb-2">Vital Signs</h3>
                  
                  <div>
                    <Field
                      name="vitals.bloodPressure"
                      placeholder="Blood Pressure (e.g., 120/80)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Field
                      type="number"
                      name="vitals.temperature"
                      placeholder="Temperature (°C)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Field
                      type="number"
                      name="vitals.heartRate"
                      placeholder="Heart Rate (bpm)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Field
                      type="number"
                      name="vitals.weight"
                      placeholder="Weight (kg)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">Symptoms</h3>
                  <FieldArray name="symptoms">
                    {({ push, remove }) => (
                      <div className="space-y-2">
                        {values.symptoms.map((symptom, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Field
                              name={`symptoms.${index}`}
                              placeholder="Enter symptom"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                            {values.symptoms.length > 1 && (
                              <button
                                type="button"
                                onClick={() => remove(index)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => push('')}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                        >
                          <Plus className="h-4 w-4 mr-1" /> Add Symptom
                        </button>
                      </div>
                    )}
                  </FieldArray>
                  <ErrorMessage name="symptoms" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    as="textarea"
                    name="diagnosis"
                    placeholder="Diagnosis"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                  <ErrorMessage name="diagnosis" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <Field
                    as="textarea"
                    name="treatment"
                    placeholder="Treatment Plan"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                  <ErrorMessage name="treatment" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">Medications</h3>
                  <FieldArray name="medications">
                    {({ push, remove }) => (
                      <div className="space-y-4">
                        {values.medications.map((medication, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <Field
                                name={`medications.${index}.name`}
                                placeholder="Medication name"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                              <Field
                                name={`medications.${index}.dosage`}
                                placeholder="Dosage"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                              <Field
                                name={`medications.${index}.frequency`}
                                placeholder="Frequency"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                              <Field
                                name={`medications.${index}.duration`}
                                placeholder="Duration"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            {values.medications.length > 1 && (
                              <button
                                type="button"
                                onClick={() => remove(index)}
                                className="text-red-600 hover:text-red-800 flex items-center"
                              >
                                <Trash2 className="h-4 w-4 mr-1" /> Remove
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => push({ name: '', dosage: '', frequency: '', duration: '' })}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                        >
                          <Plus className="h-4 w-4 mr-1" /> Add Medication
                        </button>
                      </div>
                    )}
                  </FieldArray>
                </div>

                <div>
                  <Field
                    as="textarea"
                    name="notes"
                    placeholder="Additional notes..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div>
                  <Field
                    type="date"
                    name="nextVisit"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <label className="text-sm text-gray-600">Next Visit Date</label>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Saving...' : 'Save Record'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default PatientHealthForm;