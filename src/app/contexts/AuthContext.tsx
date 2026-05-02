import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  nim?: string;
  nip?: string;
  role: 'student' | 'lecturer' | 'admin' | 'superadmin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo authentication - replace with real API call
    if (email === 'student@university.ac.id' && password === 'student123') {
      const userData: User = {
        id: '1',
        name: 'Ahmad Rizki',
        email: 'student@university.ac.id',
        nim: '2021001',
        role: 'student'
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    } else if (email === 'lecturer@university.ac.id' && password === 'lecturer123') {
      const userData: User = {
        id: '2',
        name: 'Dr. Andi Wijaya',
        email: 'lecturer@university.ac.id',
        nip: '198501012010121001',
        role: 'lecturer'
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    } else if (email === 'admin@university.ac.id' && password === 'admin123') {
      const userData: User = {
        id: '3',
        name: 'Prof. Dr. Budi Santoso',
        email: 'admin@university.ac.id',
        nip: '197801011999031001',
        role: 'admin'
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    } else if (email === 'superadmin@university.ac.id' && password === 'superadmin123') {
      const userData: User = {
        id: '4',
        name: 'Dr. Ir. Soekarno Hatta',
        email: 'superadmin@university.ac.id',
        nip: '196501011990031001',
        role: 'superadmin'
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
