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

  const login = async (
  email: string,
  password: string
): Promise<boolean> => {

  // SUPERADMIN DUMMY
  if (
    email === 'superadmin@university.ac.id' &&
    password === 'superadmin123'
  ) {

    const userData: User = {
      id: '0',
      name: 'Super Admin',
      email: email,
      role: 'superadmin'
    };

    setUser(userData);

    localStorage.setItem(
      'user',
      JSON.stringify(userData)
    );

    return true;
  }

  // LOGIN DATABASE
  try {

    const response = await fetch(
      'http://localhost:5000/api/login',
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data =
      await response.json();

    if (data.success) {

      const userData: User = {
        id: data.user.id.toString(),
        name: data.user.nama,
        email: data.user.email,
        role: data.user.role
      };

      setUser(userData);

      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      );

      return true;
    }

    return false;

  } catch (error) {

    console.error(error);

    return false;
  }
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
