import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute from './components/common/ProtectedRoute';

import RegisterForm from './features/auth/components/RegisterForm';
import LoginForm from './features/auth/components/LoginForm';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import BuyerDashboard from './pages/buyer/BuyerDashboard';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/dashboard/farmer" element={
                <ProtectedRoute role="FARMER"><FarmerDashboard /></ProtectedRoute>
              } />
              <Route path="/dashboard/buyer" element={
                <ProtectedRoute role="BUYER"><BuyerDashboard /></ProtectedRoute>
              } />
              <Route path="/" element={<Navigate to="/register" />} />
            </Routes>
          </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  );
}