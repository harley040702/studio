
'use client';

import { useRequests } from '@/hooks/use-requests';
import { AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { driverEmails } from '@/contexts/auth-context';

export default function ManageRequests() {
  const { requests, loading, error } = useRequests({ status: 'pending' });
  const { toast } = useToast();

  const handleApprove = async (request: any) => {
    const driverEmail = prompt("Assign a driver by email:", driverEmails[0] || '');
    if (!driverEmail || !driverEmails.includes(driverEmail)) {
        toast({ variant: 'destructive', title: 'Invalid Driver', description: 'Please enter a valid driver email.' });
        return;
    }
    
    const batch = writeBatch(db);

    // 1. Create a new booking document
    const newBookingRef = doc(collection(db, "bookings"));
    batch.set(newBookingRef, {
      ...request,
      status: 'approved',
      driverEmail,
      approvedAt: serverTimestamp(),
      requestId: request.id,
      checklist: { cargoLoaded: false, documentsCompleted: false, vehicleChecked: false },
    });

    // 2. Update the original request
    const requestRef = doc(db, "requests", request.id);
    batch.update(requestRef, { 
        status: 'approved',
        bookingId: newBookingRef.id 
    });

    try {
      await batch.commit();
      toast({ title: "Request Approved", description: `${request.name}'s booking has been approved.` });
    } catch(e) {
      console.error(e);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not approve the request.' });
    }
  };

  const handleReject = async (requestId: string) => {
    const reason = prompt("Reason for rejection (optional):");
    const batch = writeBatch(db);
    const requestRef = doc(db, "requests", requestId);
    batch.update(requestRef, { 
        status: 'rejected',
        rejectionReason: reason || "No reason provided."
    });

    try {
      await batch.commit();
      toast({ title: "Request Rejected" });
    } catch(e) {
      console.error(e);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not reject the request.' });
    }
  };


  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        Pending Requests
      </h2>
      <ul id="pendingList" className="space-y-3 max-h-96 overflow-y-auto">
        {loading && <li className="text-center text-gray-400">Loading requests...</li>}
        {error && <li className="text-center text-red-400 flex items-center justify-center gap-2"><AlertCircle size={18}/>Could not load requests.</li>}
        {!loading && requests.length === 0 && <li className="text-center text-gray-400">No pending requests.</li>}
        {!loading && requests.map(req => (
            <li key={req.id} className="pending-item status-pending p-3 rounded-lg bg-gray-800 flex justify-between items-start">
                <div>
                    <p className="font-bold">{req.vehicle} - {req.purpose}</p>
                    <p className="text-sm">{req.name} to {req.destination}</p>
                    <p className="text-xs text-gray-400">{new Date(req.date).toDateString()} at {req.time}</p>
                    <p className="text-xs text-gray-500">Submitted by: {req.submittedBy}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-green-500 hover:bg-green-600 text-black border-none" onClick={() => handleApprove(req)}>Approve</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleReject(req.id)}>Reject</Button>
                </div>
            </li>
        ))}
      </ul>
    </div>
  );
}
