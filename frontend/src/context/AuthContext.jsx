import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginRequest, registerRequest } from '../services/authService.js';
import { setAuthToken } from '../services/api.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('sneakpeek_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('sneakpeek_token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setAuthToken(token);
    if (token && user) {
      localStorage.setItem('sneakpeek_user', JSON.stringify(user));
      localStorage.setItem('sneakpeek_token', token);
    }
  }, [token, user]);

  const login = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginRequest(payload);
      setUser(data.user);
      setToken(data.token);
      setAuthToken(data.token);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await registerRequest(payload);
      setUser(data.user);
      setToken(data.token);
      setAuthToken(data.token);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setAuthToken(null);
    localStorage.removeItem('sneakpeek_user');
    localStorage.removeItem('sneakpeek_token');
  };

  const value = useMemo(
    () => ({ user, token, loading, error, login, register, logout }),
    [user, token, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
