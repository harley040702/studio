
'use client';

import { useState } from 'react';
import { useRequests } from '@/hooks/use-requests';
import { AlertCircle, LoaderCircle } from 'lucide-react';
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
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { notifyUserOfStatusChange, notifyDriverOfAssignment } from '@/ai/flows/booking-notifications-flow';

export default function ManageRequests() {
  const { requests, loading, error } = useRequests({ status: 'pending' });
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [editedDate, setEditedDate] = useState<Date | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState<string | null>(null); // To track which request is being processed

  const openApproveDialog = (request: Request) => {
    setSelectedRequest(request);
    setSelectedDriver('');
    // The date from firestore is 'yyyy-MM-dd'. Need to add a day because of timezone issues.
    const dateParts = request.date.split('-').map(p => parseInt(p, 10));
    setEditedDate(new Date(dateParts[0], dateParts[1] - 1, dateParts[2]));
    setIsDialogOpen(true);
  };

  const handleApprove = async () => {
    if (!selectedRequest || !selectedDriver || !editedDate) {
        toast({ variant: 'destructive', title: 'Selection Missing', description: 'Please select a driver and a date.' });
        return;
    }
    
    setIsProcessing(selectedRequest.id);
    
    const batch = writeBatch(db);
    const newBookingRef = doc(collection(db, "bookings"));
    const { id, ...requestData } = selectedRequest;
    
    const newBookingData = {
        ...requestData,
        date: format(editedDate, 'yyyy-MM-dd'),
        status: 'approved' as const,
        driverEmail: selectedDriver,
        approvedAt: serverTimestamp(),
        requestId: selectedRequest.id,
        checklist: { cargoLoaded: false, documentsCompleted: false, vehicleChecked: false },
    };

    batch.set(newBookingRef, newBookingData);

    const requestRef = doc(db, "requests", selectedRequest.id);
    batch.update(requestRef, { 
        status: 'approved',
        bookingId: newBookingRef.id 
    });

    try {
      await batch.commit();
      toast({ title: "Request Approved", description: `${selectedRequest.name}'s booking has been approved.` });

      // Send notifications
      try {
        // Notify user of approval
        await notifyUserOfStatusChange({
            userEmail: selectedRequest.submittedBy,
            requestId: selectedRequest.id,
            status: 'approved',
            vehicle: selectedRequest.vehicle,
            date: newBookingData.date,
        });

        // Notify driver of assignment
        await notifyDriverOfAssignment({
            driverEmail: selectedDriver,
            bookingId: newBookingRef.id,
            vehicle: newBookingData.vehicle,
            date: newBookingData.date,
            time: newBookingData.time,
            destination: newBookingData.destination,
        });
      } catch (notificationError) {
          console.error("Failed to send notification:", notificationError);
      }

    } catch(e) {
      console.error("Approval Error: ", e);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not approve the request. See console for details.' });
    } finally {
      setIsDialogOpen(false);
      setSelectedRequest(null);
      setSelectedDriver('');
      setEditedDate(undefined);
      setIsProcessing(null);
    }
  };

  const handleReject = async (requestId: string) => {
    const requestToReject = requests.find(r => r.id === requestId);
    if (!requestToReject) return;

    const reason = prompt("Reason for rejection (optional):");
    setIsProcessing(requestId);
    const batch = writeBatch(db);
    const requestRef = doc(db, "requests", requestId);
    batch.update(requestRef, { 
        status: 'rejected',
        rejectionReason: reason || "No reason provided."
    });

    try {
      await batch.commit();
      toast({ title: "Request Rejected" });
      
      // Send notification
      try {
          await notifyUserOfStatusChange({
              userEmail: requestToReject.submittedBy,
              requestId: requestToReject.id,
              status: 'rejected',
              vehicle: requestToReject.vehicle,
              date: requestToReject.date,
              rejectionReason: reason || "No reason provided.",
          });
      } catch (notificationError) {
          console.error("Failed to send rejection notification:", notificationError);
      }

    } catch(e) {
      console.error(e);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not reject the request.' });
    } finally {
        setIsProcessing(null);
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
                  <div className="flex-grow space-y-1">
                      <p className="font-bold">{req.vehicle} - {req.purpose}</p>
                      <p className="text-sm">{req.name} to {req.destination}</p>
                      <p className="text-xs text-gray-400">{new Date(req.date.replace(/-/g, '/')).toDateString()}</p>
                      <p className="text-xs text-gray-500">Submitted by: {req.submittedBy}</p>
                      {req.descriptions && req.descriptions.length > 0 && (
                        <div className="border-t border-gray-700 pt-2 mt-2">
                          <h4 className="text-sm font-semibold text-green-400 mb-1">Additional Details:</h4>
                          <ul className="text-xs list-disc list-inside space-y-1 text-gray-300">
                            {req.descriptions.map((item, index) => (
                              <li key={index}>
                                {item.qty}x {item.description}
                                {item.remarks && ` (${item.remarks})`}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                      <Button size="sm" variant="outline" className="bg-green-500 hover:bg-green-600 text-black border-none" onClick={() => openApproveDialog(req)} disabled={!!isProcessing}>
                        {isProcessing === req.id ? <LoaderCircle className="animate-spin" /> : 'Approve'}
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleReject(req.id)} disabled={!!isProcessing}>
                        {isProcessing === req.id ? <LoaderCircle className="animate-spin" /> : 'Reject'}
                      </Button>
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
             <div className="grid grid-cols-2 gap-4">
                <p><strong>Requestor:</strong></p><p>{selectedRequest?.name}</p>
                <p><strong>Vehicle:</strong></p><p>{selectedRequest?.vehicle}</p>
                <p><strong>Original Date:</strong></p><p>{selectedRequest?.date ? new Date(selectedRequest.date.replace(/-/g, '/')).toDateString() : ''}</p>
             </div>
             <div className="space-y-2">
                <Label htmlFor="date-select">Adjust Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal bg-gray-800 text-white hover:bg-gray-700 hover:text-white",
                        !editedDate && "text-muted-foreground"
                        )}
                        disabled={!!isProcessing}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {editedDate ? format(editedDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-gray-900 border-green-500">
                    <Calendar
                        mode="single"
                        selected={editedDate}
                        onSelect={setEditedDate}
                        initialFocus
                        className="text-white"
                        classNames={{
                            caption_label: "text-white",
                            nav_button: "text-white",
                            head_cell: "text-green-400",
                            day: "text-white hover:bg-green-700",
                            day_today: "bg-green-500 text-black",
                            day_selected: "bg-green-600 text-black"
                        }}
                    />
                    </PopoverContent>
                </Popover>
             </div>
             <div className="space-y-2">
                <Label htmlFor="driver-select">Assign Driver</Label>
                <Select value={selectedDriver} onValueChange={setSelectedDriver} disabled={!!isProcessing}>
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
              <Button type="button" variant="ghost" disabled={!!isProcessing}>Cancel</Button>
            </DialogClose>
            <Button type="button" className="bg-green-500 hover:bg-green-600 text-black" onClick={handleApprove} disabled={!selectedDriver || !editedDate || !!isProcessing}>
              {isProcessing ? <LoaderCircle className="animate-spin" /> : 'Confirm & Approve'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

    