import { useState } from 'react';
import { cropService } from '../../../services/api';

export default function CropForm() {
  const [crop, setCrop] = useState({ name: '', quantity: '', price: '', quality: 'A' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await cropService.create(crop); // Story 2.4 [cite: 64]
    alert("Crop listed successfully!");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-emerald-50">
      <h3 className="text-xl font-bold text-emerald-900 mb-4">List New Crop</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input placeholder="Crop Name (e.g. Rice)" className="p-3 border rounded-xl" required
          onChange={(e) => setCrop({...crop, name: e.target.value})} />
        <input type="number" placeholder="Quantity (kg)" className="p-3 border rounded-xl" required
          onChange={(e) => setCrop({...crop, quantity: e.target.value})} />
        <input type="number" placeholder="Price per kg (₹)" className="p-3 border rounded-xl" required
          onChange={(e) => setCrop({...crop, price: e.target.value})} />
        <select className="p-3 border rounded-xl" onChange={(e) => setCrop({...crop, quality: e.target.value})}>
          <option value="A">Premium (Quality A)</option>
          <option value="B">Standard (Quality B)</option>
          <option value="C">Economy (Quality C)</option>
        </select>
        <button className="md:col-span-2 btn-primary">Publish Listing</button>
      </form>
    </div>
  );
}