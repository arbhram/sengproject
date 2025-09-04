// import React, { createContext, useContext, useState, useEffect } from 'react';
// import axios from 'axios';

// const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// // Updated API URL to match your backend port
// const API_URL = 'http://localhost:3001/api';

// axios.defaults.baseURL = API_URL;

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//       fetchProfile();
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const { data } = await axios.get('/auth/profile');
//       setUser(data);
//     } catch (error) {
//       localStorage.removeItem('token');
//       delete axios.defaults.headers.common['Authorization'];
//     } finally {
//       setLoading(false);
//     }
//   };

//   const login = async (credentials) => {
//     const { data } = await axios.post('/auth/login', credentials);
//     localStorage.setItem('token', data.token);
//     axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
//     setUser(data.user);
//     return data;
//   };

//   const register = async (userData) => {
//     const { data } = await axios.post('/auth/register', userData);
//     localStorage.setItem('token', data.token);
//     axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
//     setUser(data.user);
//     return data;
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     delete axios.defaults.headers.common['Authorization'];
//     setUser(null);
//   };

//   const value = { user, login, register, logout, loading };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API_URL = 'http://localhost:3001/api';

axios.defaults.baseURL = API_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get('/auth/profile');
      setUser(data);
    } catch (error) {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    } finally {
      setLoading(false);
    }
  };

  // const login = async (credentials) => {
  //   const { data } = await axios.post('/auth/login', credentials);
  //   localStorage.setItem('token', data.token);
  //   axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
  //   setUser(data.user);
  //   return data;
  // };

  // In your AuthContext.jsx, modify the login function:
const login = async (credentials) => {
  try {
    console.log('Sending login request with:', credentials);
    
    const { data } = await axios.post('/auth/login', credentials);
    localStorage.setItem('token', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    setUser(data.user);
    return data;
  } catch (error) {
    console.error('Login error details:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    throw error;
  }
};

  const register = async (userData) => {
    const { data } = await axios.post('/auth/register', userData);
    localStorage.setItem('token', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const value = { user, login, register, logout, loading };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};