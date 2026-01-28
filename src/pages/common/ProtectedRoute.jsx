import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-emerald-600">Loading...</div>;
  if (!user) return <Navigate to="/login" />; [cite_start]// Story 1.10 [cite: 44]
  if (role && user.role !== role) return <Navigate to="/" />; [cite_start]// Story 1.8 [cite: 36]

  return children;
}