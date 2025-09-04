import React, { useState, useEffect } from 'react';
import { X, FileText, Calendar, User, Clock, Heart, Thermometer, Activity, Scale } from 'lucide-react';
import axios from 'axios';

const PatientRecord = ({ patient, onClose }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (patient && patient._id) {
      fetchPatientRecords(patient._id);
    }
  }, [patient]);

  const fetchPatientRecords = async (patientId) => {
    try {
      setLoading(true);
      const { data } = await axios.get(`doctor/patient/${patientId}/records`);
      setRecords(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching patient records:', err);
      setError('Failed to load patient records. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!patient) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Medical Records for {patient.name}
            </h2>
            <p className="text-sm text-gray-600 mt-1">{patient.email}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-500 mt-4">Loading records...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <FileText className="h-16 w-16 text-red-300 mx-auto mb-4" />
              <p className="text-red-500 text-lg mb-4">{error}</p>
              <button
                onClick={() => fetchPatientRecords(patient._id)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : records.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No medical records found</p>
              <p className="text-gray-400 text-sm mt-2">
                This patient doesn't have any health records yet.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {records.map((record) => (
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
      </div>
    </div>
  );
};

export default PatientRecord;