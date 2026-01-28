import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import { authService } from '../../../services/authService';

export default function LoginForm() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await authService.login({ phone, password }); [cite_start]// Story 1.2 [cite: 9, 10]
    login(res.data);
    navigate(`/dashboard/${res.data.user.role.toLowerCase()}`); [cite_start]// Story 1.8 [cite: 36]
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h2>
        <p className="text-slate-500 mb-8 text-sm">Use "1..." for Buyer or any other number for Farmer</p>
        <form onSubmit={handleLogin} className="space-y-5">
          <input type="tel" placeholder="Phone" required className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500" 
            onChange={(e) => setPhone(e.target.value)} />
          <input type="password" placeholder="Password" required className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500" 
            onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black shadow-xl transition-transform active:scale-95">Login</button>
        </form>
      </div>
    </div>
  );
}