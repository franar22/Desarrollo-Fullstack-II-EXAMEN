import React, { useState, useEffect, createContext, useContext } from 'react';
import { authService } from '../services/authService';


type UserInfo = {
  id: number;
  username: string;
  firstname: string;
  lastname: string;
  role: string;
};

type AuthContextType = {
  user: UserInfo | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  loading: boolean;
};


const AuthContext = createContext<AuthContextType | undefined>(undefined);


export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('token');
      if (savedToken) {
        try {
          const isValid = await authService.validateToken(savedToken);
          if (isValid) {
            setToken(savedToken);
            const userInfo = await authService.getUserInfo(savedToken);
            setUser(userInfo);
          } else {
            localStorage.removeItem('token');
          }
        } catch (error) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (username: string, password: string) => {
    const response = await authService.login({ username, password });
    localStorage.setItem('token', response.token);
    setToken(response.token);
    setUser({
      id: 0,
      username: response.username,
      firstname: response.firstname,
      lastname: response.lastname,
      role: response.role,
    });
  };

  const register = async (userData: any) => {
    const response = await authService.register(userData);
    localStorage.setItem('token', response.token);
    setToken(response.token);
    setUser({
      id: 0,
      username: response.username,
      firstname: response.firstname,
      lastname: response.lastname,
      role: response.role,
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading
  };

  return React.createElement(AuthContext.Provider, { value }, children);
};