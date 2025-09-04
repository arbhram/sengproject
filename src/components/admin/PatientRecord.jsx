import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Calendar, User, Clock, FileText, X } from 'lucide-react';

const PatientRecord = ({ isOpen, onClose }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientHistory, setPatientHistory] = useState([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchPatients();
      fetchDoctors();
    }
  }, [isOpen]);

  useEffect(() => {
    filterPatients();
  }, [patients, selectedDoctor, searchTerm]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/admin/patients/simple');
      setPatients(data);
      setFilteredPatients(data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const { data } = await axios.get('/admin/doctors');
      setDoctors(data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const fetchPatientHistory = async (patientId) => {
    try {
      const { data } = await axios.get(`/doctor/patient/${patientId}/records`);
      setPatientHistory(data);
      setShowHistoryModal(true);
    } catch (error) {
      console.error('Error fetching patient history:', error);
    }
  };

  const filterPatients = () => {
    let filtered = patients;

    if (selectedDoctor) {
      filtered = filtered.filter(patient => 
        patient.waitlistEntries?.some(entry => 
          entry.doctorId?._id === selectedDoctor
        )
      );
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(patient =>
        patient.user?.name?.toLowerCase().includes(term) ||
        patient.user?.email?.toLowerCase().includes(term) ||
        patient.patientId?.toLowerCase().includes(term)
      );
    }

    setFilteredPatients(filtered);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Filters */}
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                >
                  <option value="">All Doctors</option>
                  {doctors.map(doctor => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.name} - {doctor.specialty}
                    </option>
                  ))}
                </select>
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
                <p className="text-gray-600">No patients found</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredPatients.map(patient => (
                  <div key={patient._id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {patient.user?.name}
                          </h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            ID: {patient.patientId}
                          </span>
                          {patient.user?.isActive ? (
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
                            <strong>Email:</strong> {patient.user?.email}
                          </div>
                          <div>
                            <strong>Phone:</strong> {patient.user?.phone || 'N/A'}
                          </div>
                          <div>
                            <strong>Joined:</strong> {formatDate(patient.user?.createdAt)}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="flex items-center text-sm text-gray-600">
                            <Calendar className="h-4 w-4 mr-1" />
                            Appointments: {patient.attendanceTracking?.totalAppointments || 0}
                          </span>
                          <span className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-1" />
                            Attendance: {patient.attendanceTracking?.attendanceRate || 100}%
                          </span>
                        </div>

                        {patient.waitlistEntries && patient.waitlistEntries.length > 0 && (
                          <div className="mb-3">
                            <h4 className="text-sm font-semibold text-gray-700 mb-1">Waitlist Entries:</h4>
                            <div className="flex flex-wrap gap-2">
                              {patient.waitlistEntries.map(entry => (
                                <span
                                  key={entry._id}
                                  className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full"
                                >
                                  Dr. {entry.doctorId?.name} - {entry.status}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col space-y-2">
                        <button
                          onClick={() => fetchPatientHistory(patient.user?._id)}
                          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          View History
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                Medical History - {selectedPatient?.user?.name}
              </h2>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[70vh] p-6">
              {patientHistory.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No medical history found</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {patientHistory.map(record => (
                    <div key={record._id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {formatDate(record.createdAt)}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Doctor: {record.doctor?.name}
                          </p>
                        </div>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {record.diagnosis}
                        </span>
                      </div>

                      {record.vitals && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-700 mb-2">Vitals:</h4>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            {record.vitals.bloodPressure && (
                              <div>BP: {record.vitals.bloodPressure}</div>
                            )}
                            {record.vitals.temperature && (
                              <div>Temp: {record.vitals.temperature}°C</div>
                            )}
                            {record.vitals.heartRate && (
                              <div>HR: {record.vitals.heartRate}bpm</div>
                            )}
                            {record.vitals.weight && (
                              <div>Weight: {record.vitals.weight}kg</div>
                            )}
                          </div>
                        </div>
                      )}

                      {record.symptoms && record.symptoms.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-700 mb-2">Symptoms:</h4>
                          <div className="flex flex-wrap gap-2">
                            {record.symptoms.map(symptom => (
                              <span
                                key={symptom}
                                className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                              >
                                {symptom}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {record.treatment && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-700 mb-2">Treatment:</h4>
                          <p className="text-sm text-gray-800">{record.treatment}</p>
                        </div>
                      )}

                      {record.medications && record.medications.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-700 mb-2">Medications:</h4>
                          <div className="space-y-2">
                            {record.medications.map((med, index) => (
                              <div key={index} className="text-sm">
                                <strong>{med.name}</strong> - {med.dosage}, {med.frequency}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {record.notes && (
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Notes:</h4>
                          <p className="text-sm text-gray-800">{record.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PatientRecord;