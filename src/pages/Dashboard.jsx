import React from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/common/Layout';
import PatientDashboard from '../components/patient/PatientDashboard';
import DoctorDashboard from '../components/doctor/DoctorDashboard';
import AdminDashboard from '../components/admin/AdminDashboard';
import ReceptionistDashboard from '../components/Reception/ReceptionistDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch(user?.role) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'admin':
        return <AdminDashboard />;
        case 'receptionist':
        return <ReceptionistDashboard />;
        
      default:
        return <div>Invalid user role</div>;
    }
  };

  return (
    <Layout>
      {renderDashboard()}
    </Layout>
  );
};

export default Dashboard;