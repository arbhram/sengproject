import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import Dashboard from './pages/Dashboard';
import PatientRecord from './components/doctor/PatientRecord';
import Homepage from './components/common/Homepage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                 
                </ProtectedRoute>
              } 
            />
            <Route 
  path="/patients" 
  element={
    <ProtectedRoute allowedRoles={['doctor','admin']}>
      <PatientRecord />
    </ProtectedRoute>
  } 
/>

            <Route path="/" element={<Navigate to="/" replace />} />
           
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
