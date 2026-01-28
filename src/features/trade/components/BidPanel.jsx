import { useState, useEffect, useContext } from 'react';
import { SocketContext } from '../../../context/SocketContext';

export default function BidPanel({ auctionId, initialBid }) {
  const socket = useContext(SocketContext);
  const [highestBid, setHighestBid] = useState(initialBid);
  const [myBid, setMyBid] = useState('');

  useEffect(() => {
    if (!socket) return;
    socket.on('new_high_bid', (data) => {
      if (data.auctionId === auctionId) setHighestBid(data.amount); // Story 4.3 [cite: 148, 150]
    });
    return () => socket.off('new_high_bid');
  }, [socket, auctionId]);

  const placeBid = (e) => {
    e.preventDefault();
    socket.emit('place_bid', { auctionId, amount: Number(myBid) }); // Story 4.3 [cite: 149]
    setMyBid('');
  };

  return (
    <div className="glass-card p-6 border-l-4 border-emerald-500">
      <div className="flex justify-between items-center mb-4">
        <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Current High Bid</span>
        <span className="text-2xl font-black text-emerald-600">₹{highestBid}</span>
      </div>
      <form onSubmit={placeBid} className="flex gap-2">
        <input 
          type="number" 
          value={myBid} 
          onChange={(e) => setMyBid(e.target.value)}
          placeholder="Enter bid amount..."
          className="flex-1 p-3 rounded-xl border border-emerald-100 focus:ring-2 focus:ring-emerald-500"
        />
        <button className="btn-primary py-2 px-4 shadow-none">Bid</button>
      </form>
    </div>
  );
}