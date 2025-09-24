import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AuthState, AuthContextType, LoginCredentials, RegisterData, User } from '../types/auth';

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  selectedPortal: null,
  loading: false,
  error: null
};

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; portal: 'admin' | 'student' } }
  | { type: 'LOGIN_ERROR'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'SELECT_PORTAL'; payload: 'admin' | 'student' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: { user: User; portal: 'admin' | 'student' } }
  | { type: 'REGISTER_ERROR'; payload: string };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return { ...state, loading: true, error: null };
    
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        selectedPortal: action.payload.portal,
        error: null
      };
    
    case 'LOGIN_ERROR':
    case 'REGISTER_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    
    case 'LOGOUT':
      return {
        ...initialState
      };
    
    case 'SELECT_PORTAL':
      return {
        ...state,
        selectedPortal: action.payload
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Alex Admin',
    email: 'admin@aidevacademy.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    role: 'admin',
    permissions: ['user_management', 'course_management', 'analytics', 'system_settings'],
    lastLogin: new Date(),
    createdAt: new Date('2023-01-01')
  },
  {
    id: 'student-1',
    name: 'Sarah Developer',
    email: 'student@example.com',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    role: 'student',
    permissions: ['course_access', 'community_access', 'practice_lab'],
    lastLogin: new Date(),
    createdAt: new Date('2023-06-15')
  }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, dispatch] = useReducer(authReducer, initialState);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication logic
      const user = mockUsers.find(u => 
        u.email === credentials.email && 
        (credentials.portal === 'admin' ? u.role === 'admin' : u.role === 'student')
      );
      
      if (!user) {
        throw new Error('Invalid credentials or portal selection');
      }
      
      // Mock password validation (in real app, this would be handled by backend)
      const validPasswords = {
        'admin@aidevacademy.com': 'admin123',
        'student@example.com': 'student123'
      };
      
      if (validPasswords[credentials.email as keyof typeof validPasswords] !== credentials.password) {
        throw new Error('Invalid password');
      }
      
      dispatch({ 
        type: 'LOGIN_SUCCESS', 
        payload: { user, portal: credentials.portal }
      });
      
    } catch (error) {
      dispatch({ 
        type: 'LOGIN_ERROR', 
        payload: error instanceof Error ? error.message : 'Login failed'
      });
    }
  };

  const register = async (data: RegisterData): Promise<void> => {
    dispatch({ type: 'REGISTER_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Validate passwords match
      if (data.password !== data.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === data.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }
      
      // Create new user
      const newUser: User = {
        id: `${data.portal}-${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.portal === 'admin' ? 'admin' : 'student',
        permissions: data.portal === 'admin' 
          ? ['user_management', 'course_management', 'analytics', 'system_settings']
          : ['course_access', 'community_access', 'practice_lab'],
        lastLogin: new Date(),
        createdAt: new Date()
      };
      
      // Add to mock database
      mockUsers.push(newUser);
      
      dispatch({ 
        type: 'REGISTER_SUCCESS', 
        payload: { user: newUser, portal: data.portal }
      });
      
    } catch (error) {
      dispatch({ 
        type: 'REGISTER_ERROR', 
        payload: error instanceof Error ? error.message : 'Registration failed'
      });
    }
  };

  const logout = (): void => {
    dispatch({ type: 'LOGOUT' });
  };

  const selectPortal = (portal: 'admin' | 'student'): void => {
    dispatch({ type: 'SELECT_PORTAL', payload: portal });
  };

  const clearError = (): void => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const contextValue: AuthContextType = {
    authState,
    login,
    register,
    logout,
    selectPortal,
    clearError
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};