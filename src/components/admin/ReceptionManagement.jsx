import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddReceptionistModal from './AddReceptionistModal';

const ReceptionistsManagement = () => {
  const [receptionists, setReceptionists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchReceptionists();
  }, []);

  const fetchReceptionists = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/admin/receptionists', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReceptionists(response.data);
    } catch (error) {
      console.error('Error fetching receptionists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (receptionistId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/admin/user/${receptionistId}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchReceptionists(); // Refresh the list
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleDelete = async (receptionistId) => {
    if (window.confirm('Are you sure you want to delete this receptionist?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/admin/receptionist/${receptionistId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchReceptionists(); // Refresh the list
      } catch (error) {
        console.error('Error deleting receptionist:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Receptionists Management</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-150"
        >
          Add Receptionist
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Employee ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {receptionists.map((receptionist) => (
              <tr key={receptionist._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {receptionist.employeeId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {receptionist.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {receptionist.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {receptionist.phone || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      receptionist.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {receptionist.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleToggleStatus(receptionist._id, receptionist.isActive)}
                    className={`text-xs px-3 py-1 rounded ${
                      receptionist.isActive
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {receptionist.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDelete(receptionist._id)}
                    className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded hover:bg-red-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {receptionists.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No receptionists found. Add your first receptionist to get started.
          </div>
        )}
      </div>

      <AddReceptionistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReceptionistAdded={fetchReceptionists}
      />
    </div>
  );
};

export default ReceptionistsManagement;