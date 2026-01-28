import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem('role');
    [cite_start]if (role) setUser({ role }); // Story 1.8: Persist role [cite: 34, 36]
    setLoading(false);
  }, []);

  const login = (data) => {
    localStorage.setItem('token', data.token); [cite_start]// Story 1.2 [cite: 12]
    localStorage.setItem('role', data.user.role); [cite_start]// Story 1.8 [cite: 34]
    setUser(data.user);
  };

  const logout = () => {
    localStorage.clear(); [cite_start]// Story 1.10 [cite: 42]
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};