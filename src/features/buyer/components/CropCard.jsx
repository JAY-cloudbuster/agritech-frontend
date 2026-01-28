import { formatCurrency } from '../../../utils/formatters';

export default function CropCard({ crop, onBuy }) {
  return (
    <div className="glass-card overflow-hidden group hover:border-emerald-500 transition-all duration-300">
      {/* Story 3.9: Virtual Crop Inspection [cite: 130] */}
      <div className="relative h-48 overflow-hidden">
        <img src={crop.imageUrl || '/placeholder-crop.jpg'} alt={crop.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-md text-[10px] font-black uppercase">
          {crop.quality} Quality [cite: 62]
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-bold text-slate-800">{crop.name}</h4>
          <span className="text-emerald-600 font-black">{formatCurrency(crop.price)}/kg</span>
        </div>
        
        <p className="text-xs text-slate-500 line-clamp-2">By Farmer {crop.farmerName} • {crop.location}</p>
        
        {/* Story 4.1: Fixed-Price Purchase [cite: 138] */}
        <button 
          onClick={() => onBuy(crop)}
          className="w-full btn-primary py-2 text-sm shadow-emerald-100"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}