
'use client';

import { useState } from 'react';
import { useRequests } from '@/hooks/use-requests';
import { AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { driverEmails } from '@/contexts/auth-context';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from './ui/label';
import type { Request } from '@/hooks/use-requests';

export default function ManageRequests() {
  const { requests, loading, error } = useRequests({ status: 'pending' });
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [selectedDriver, setSelectedDriver] = useState('');

  const openApproveDialog = (request: Request) => {
    setSelectedRequest(request);
    setSelectedDriver('');
    setIsDialogOpen(true);
  };

  const handleApprove = async () => {
    if (!selectedRequest || !selectedDriver) {
        toast({ variant: 'destructive', title: 'Selection Missing', description: 'Please select a driver.' });
        return;
    }
    
    const batch = writeBatch(db);

    // 1. Create a new booking document
    const newBookingRef = doc(collection(db, "bookings"));
    const { id, ...requestData } = selectedRequest;
    
    // Correctly handle the date string to avoid timezone issues.
    // The requestData.date is 'yyyy-MM-dd'. We need to parse it as UTC.
    const dateParts = requestData.date.split('-').map(part => parseInt(part, 10));
    const bookingDate = new Date(Date.UTC(dateParts[0], dateParts[1] - 1, dateParts[2]));

    const newBookingData = {
        ...requestData,
        date: bookingDate,
        status: 'approved' as const,
        driverEmail: selectedDriver,
        approvedAt: serverTimestamp(),
        requestId: id,
        checklist: { cargoLoaded: false, documentsCompleted: false, vehicleChecked: false },
    };
    
    // Explicitly remove the id from the new booking data.
    delete (newBookingData as any).id;


    batch.set(newBookingRef, newBookingData);

    // 2. Update the original request
    const requestRef = doc(db, "requests", selectedRequest.id);
    batch.update(requestRef, { 
        status: 'approved',
        bookingId: newBookingRef.id 
    });

    try {
      await batch.commit();
      toast({ title: "Request Approved", description: `${selectedRequest.name}'s booking has been approved.` });
    } catch(e) {
      console.error("Approval Error: ", e);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not approve the request. See console for details.' });
    } finally {
      setIsDialogOpen(false);
      setSelectedRequest(null);
      setSelectedDriver('');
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
    <>
      <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
        <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
          Pending Requests
        </h2>
        <ul id="pendingList" className="space-y-3 max-h-96 overflow-y-auto">
          {loading && <li className="text-center text-gray-400">Loading requests...</li>}
          {error && <li className="text-center text-red-400 flex items-center justify-center gap-2"><AlertCircle size={18}/>Could not load requests.</li>}
          {!loading && requests.length === 0 && <li className="text-center text-gray-400">No pending requests.</li>}
          {!loading && requests.map(req => (
              <li key={req.id} className={`pending-item status-pending p-3 rounded-lg bg-gray-800 flex justify-between items-start`}>
                  <div>
                      <p className="font-bold">{req.vehicle} - {req.purpose}</p>
                      <p className="text-sm">{req.name} to {req.destination}</p>
                      <p className="text-xs text-gray-400">{new Date(req.date.replace(/-/g, '/')).toDateString()}</p>
                      <p className="text-xs text-gray-500">Submitted by: {req.submittedBy}</p>
                  </div>
                  <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-green-500 hover:bg-green-600 text-black border-none" onClick={() => openApproveDialog(req)}>Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => handleReject(req.id)}>Reject</Button>
                  </div>
              </li>
          ))}
        </ul>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-gray-900 border-green-500 text-white">
          <DialogHeader>
            <DialogTitle className="text-green-400">Approve Request & Assign Driver</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
             <div>
                <p><strong>Requestor:</strong> {selectedRequest?.name}</p>
                <p><strong>Vehicle:</strong> {selectedRequest?.vehicle}</p>
                <p><strong>Date:</strong> {selectedRequest?.date ? new Date(selectedRequest.date.replace(/-/g, '/')).toDateString() : ''}</p>
             </div>
             <div className="space-y-2">
                <Label htmlFor="driver-select">Assign Driver</Label>
                <Select value={selectedDriver} onValueChange={setSelectedDriver}>
                  <SelectTrigger id="driver-select" className="w-full bg-gray-800 border-gray-700">
                    <SelectValue placeholder="Select a driver" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 text-white border-green-500">
                    {driverEmails.map(email => (
                      <SelectItem key={email} value={email}>{email}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
             </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="button" className="bg-green-500 hover:bg-green-600 text-black" onClick={handleApprove} disabled={!selectedDriver}>
              Confirm & Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
