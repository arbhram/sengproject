import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Clock, 
  Calendar, 
  User, 
  CheckCircle, 
  AlertCircle,
  Loader,
  Printer
} from 'lucide-react';

const PatientCheckinModal = ({ isOpen, onClose, onTokenGenerated }) => {
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [generatedTokens, setGeneratedTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch today's appointments
  const fetchTodayAppointments = async () => {
    setLoading(true);
    setError('');

    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await fetch(`/api/appointments?date=${today}&status=scheduled`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch appointments');

      const data = await response.json();
      setTodayAppointments(data.appointments || []);
    } catch (err) {
      setError('Failed to load appointments');
      console.error('Appointments error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch today's generated tokens
  const fetchTodayTokens = async () => {
    try {
      const response = await fetch('/api/tokens/today-tokens', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedTokens(data.tokens || []);
      }
    } catch (err) {
      console.error('Tokens fetch error:', err);
    }
  };

  // Generate token for appointment
  const generateAppointmentToken = async (appointmentId) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/tokens/generate-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ appointmentId })
      });

      if (!response.ok) throw new Error('Failed to generate token');

      const data = await response.json();
      
      setSuccessMessage(`Token ${data.token.token} generated successfully!`);
      
      // Refresh data
      await fetchTodayAppointments();
      await fetchTodayTokens();
      
      if (onTokenGenerated) {
        onTokenGenerated(data.token);
      }

      return data.token;
    } catch (err) {
      setError(err.message || 'Failed to generate token');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Check if appointment already has a token
  const hasGeneratedToken = (appointmentId) => {
    return generatedTokens.some(token => 
      token.appointment && token.appointment._id === appointmentId
    );
  };

  // Get token for appointment
  const getAppointmentToken = (appointmentId) => {
    return generatedTokens.find(token => 
      token.appointment && token.appointment._id === appointmentId
    );
  };

  // Print token
  const printToken = (token) => {
    const printContent = `
      <div style="text-align: center; padding: 20px; font-family: Arial, sans-serif;">
        <h2 style="margin-bottom: 10px;">Clinic Token</h2>
        <div style="font-size: 24px; font-weight: bold; margin: 20px 0;">${token.token}</div>
        <div style="margin: 10px 0;">
          <strong>Patient:</strong> ${token.patient?.name}
        </div>
        <div style="margin: 10px 0;">
          <strong>Doctor:</strong> ${token.doctor?.name}
        </div>
        <div style="margin: 10px 0;">
          <strong>Time:</strong> ${token.timeSlot}
        </div>
        <div style="margin: 10px 0; font-size: 12px;">
          Generated: ${new Date(token.createdAt).toLocaleTimeString()}
        </div>
        <div style="margin: 10px 0; font-size: 12px; color: #666;">
          Valid until: ${new Date(token.expiresAt).toLocaleString()}
        </div>
      </div>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  useEffect(() => {
    if (isOpen) {
      fetchTodayAppointments();
      fetchTodayTokens();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Patient Check-in & Token Management</h2>
            <p className="text-sm text-gray-600">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Messages */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
              <span className="text-green-700 text-sm">{successMessage}</span>
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">{todayAppointments.length}</div>
              <div className="text-sm text-blue-700">Total Appointments</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                {generatedTokens.filter(t => t.status === 'checked-in').length}
              </div>
              <div className="text-sm text-green-700">Checked In</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {generatedTokens.filter(t => t.status === 'generated').length}
              </div>
              <div className="text-sm text-yellow-700">Waiting</div>
            </div>
          </div>

          {/* Appointments List */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800 mb-4">Today's Appointments</h3>
            
            {loading ? (
              <div className="text-center py-8">
                <Loader className="w-8 h-8 animate-spin mx-auto text-blue-600" />
                <p className="text-gray-600 mt-2">Loading appointments...</p>
              </div>
            ) : todayAppointments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No appointments scheduled for today</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayAppointments.map((appointment) => {
                  const hasToken = hasGeneratedToken(appointment._id);
                  const token = getAppointmentToken(appointment._id);
                  
                  return (
                    <div
                      key={appointment._id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 text-gray-400 mr-2" />
                              <span className="font-medium">{appointment.timeSlot}</span>
                            </div>
                            <div className="flex items-center">
                              <User className="w-4 h-4 text-gray-400 mr-2" />
                              <span className="font-medium">{appointment.patient?.name}</span>
                            </div>
                            <div className="text-sm text-gray-600">
                              Dr. {appointment.doctor?.name}
                            </div>
                          </div>
                          
                          {appointment.reason && (
                            <div className="text-sm text-gray-600 mt-2">
                              Reason: {appointment.reason}
                            </div>
                          )}
                          
                          {hasToken && token && (
                            <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="font-medium text-blue-800">Token: {token.token}</span>
                                  <span className={`ml-3 px-2 py-1 rounded-full text-xs ${
                                    token.status === 'generated' 
                                      ? 'bg-yellow-100 text-yellow-800' 
                                      : token.status === 'checked-in'
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {token.status}
                                  </span>
                                </div>
                                <div className="text-sm text-blue-600">
                                  Expires: {new Date(token.expiresAt).toLocaleTimeString()}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="ml-4">
                          {hasToken ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => printToken(token)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                                title="Print Token"
                              >
                                <Printer className="w-4 h-4" />
                              </button>
                              {token.status === 'generated' && (
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                                  In Queue
                                </span>
                              )}
                            </div>
                          ) : (
                            <button
                              onClick={() => generateAppointmentToken(appointment._id)}
                              disabled={loading}
                              className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus className="w-4 h-4 mr-1" />
                              Generate Token
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Generated Tokens Summary */}
          {generatedTokens.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-gray-800 mb-4">Generated Tokens</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {generatedTokens.map((token) => (
                  <div
                    key={token._id}
                    className={`p-3 rounded-lg border ${
                      token.status === 'checked-in'
                        ? 'bg-green-50 border-green-200'
                        : token.status === 'generated'
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-lg">{token.token}</div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        token.status === 'checked-in'
                          ? 'bg-green-100 text-green-800'
                          : token.status === 'generated'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {token.status}
                      </span>
                    </div>
                    <div className="text-sm mt-1">{token.patient?.name}</div>
                    <div className="text-xs text-gray-600">Dr. {token.doctor?.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {token.timeSlot} • Expires: {new Date(token.expiresAt).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientCheckinModal;