export default function TrustGauge({ score }) { // Story 7.10 [cite: 347]
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
        <span>Trust Rating</span>
        <span>{score}%</span>
      </div>
      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
        <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${score}%` }}></div>
      </div>
    </div>
  );
}