import { useState } from 'react';
import { MapPin } from 'lucide-react';

export default function MarketMap({ farms }) {
  // Story 3.4: Interactive Crop Map 
  return (
    <div className="glass-card relative w-full h-[400px] bg-emerald-50 overflow-hidden border-2 border-emerald-100">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstripe.png')]"></div>
      <h3 className="absolute top-4 left-4 font-black text-emerald-900 bg-white/90 px-3 py-1 rounded-full shadow-sm z-10">
        Live Crop Availability Map
      </h3>
      
      {farms.map((farm) => (
        <div 
          key={farm.id}
          className="absolute cursor-pointer group transition-transform hover:scale-110"
          style={{ left: `${farm.x}%`, top: `${farm.y}%` }}
        >
          <MapPin className="text-emerald-600 fill-emerald-200" size={32} />
          <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-2 bg-white rounded-lg shadow-xl border text-xs font-bold">
            <p className="text-emerald-800">{farm.crop}</p>
            <p className="text-slate-500">{farm.village}</p>
          </div>
        </div>
      ))}
    </div>
  );
}