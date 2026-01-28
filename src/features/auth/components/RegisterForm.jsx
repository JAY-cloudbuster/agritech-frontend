import { useState } from 'react';
import { authService } from '../../../services/authService';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    role: 'FARMER', phone: '', password: '', language: 'en', avatarUrl: 'avatar_1.png'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await authService.register(formData); [cite_start]// Story 1.1 [cite: 5, 8]
    alert("Local Mock Registration Successful! Role: " + formData.role);
  };

  return (
    <div className="min-h-screen bg-[#f0f9f4] flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-emerald-100 animate-slide-up">
        <h2 className="text-3xl font-black text-emerald-900 mb-6 text-center tracking-tight">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex bg-gray-100 p-1 rounded-2xl">
            {['FARMER', 'BUYER'].map(r => (
              <button key={r} type="button" onClick={() => setFormData({...formData, role: r})} 
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.role === r ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500'}`}>{r}</button>
            ))}
          </div>
          <input type="tel" placeholder="Phone Number" required className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500" 
            onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          <input type="password" placeholder="Password" required className="w-full bg-gray-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500" 
            onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-black shadow-xl shadow-emerald-200 transition-transform active:scale-95">Sign Up</button>
        </form>
      </div>
    </div>
  );
}