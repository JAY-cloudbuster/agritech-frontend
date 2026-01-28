import CropForm from '../../features/farmer/components/CropForm';
import TrustGauge from '../../components/shared/TrustGauge';

export default function FarmerDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-slide-up">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black text-emerald-950 tracking-tighter">Farmer Dashboard</h1>
          <p className="text-emerald-600 font-bold mt-2">Manage your listings and view market trends</p>
        </div>
        <div className="hidden md:block w-64 bg-white p-4 rounded-3xl shadow-sm border border-emerald-50">
          [cite_start]<TrustGauge score={92} /> {/* Story 7.10 [cite: 347] */}
        </div>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2"><CropForm /></div>
        <div className="bg-emerald-900 rounded-[2.5rem] p-10 text-white shadow-2xl">
          <h3 className="text-2xl font-bold mb-4">Price Alert</h3>
          <p className="opacity-80 leading-relaxed italic">"Onion prices are expected to rise by 15% in the next 48 hours. Consider updating your listings."</p>
        </div>
      </div>
    </div>
  );
}