
'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRequests } from '@/hooks/use-requests';
import { AlertCircle } from 'lucide-react';

export default function BookingHistory() {
  const { currentUser } = useAuth();
  const { requests, loading, error } = useRequests(
    currentUser ? { submittedBy: currentUser.email } : {}
  );
  
  const history = currentUser
    ? requests.filter(r => r.submittedBy === currentUser.email)
    : [];


  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        My Booking History
      </h2>
      <ul id="userHistoryList" className="space-y-3 max-h-96 overflow-y-auto">
        {loading && <li className="text-center text-gray-400">Loading history...</li>}
        {error && <li className="text-center text-red-400 flex items-center justify-center gap-2"><AlertCircle size={18} />Could not load history.</li>}
        {!loading && history.length === 0 && <li className="text-center text-gray-400">No booking history available.</li>}
        
        {!loading && history.map(item => (
            <li key={item.id} className={`pending-item status-${item.status} p-3 rounded-lg bg-gray-800`}>
                <div className="flex justify-between items-center">
                    <p className="font-bold">{item.vehicle} - {item.purpose}</p>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                        item.status === 'approved' ? 'bg-green-500 text-black' :
                        item.status === 'rejected' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'
                    }`}>
                        {item.status}
                    </span>
                </div>
                <p className="text-sm text-gray-400">{item.name} to {item.destination}</p>
                <p className="text-xs text-gray-500">{new Date(item.date.replace(/-/g, '/')).toDateString()} at {item.time}</p>
            </li>
        ))}
      </ul>
    </div>
  );
}
