export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'student' | 'instructor';
  permissions: string[];
  lastLogin: Date;
  createdAt: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  selectedPortal: 'admin' | 'student' | null;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  portal: 'admin' | 'student';
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  portal: 'admin' | 'student';
}

export interface AuthContextType {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  selectPortal: (portal: 'admin' | 'student') => void;
  clearError: () => void;
}