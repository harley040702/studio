
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar as CalendarIcon, LoaderCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { driverEmails } from '@/contexts/auth-context';
import type { Booking } from '@/hooks/use-bookings';
import { db } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface EditBookingDialogProps {
  booking: Booking;
  onClose: () => void;
}

export default function EditBookingDialog({ booking, onClose }: EditBookingDialogProps) {
  const { toast } = useToast();
  
  // The date from firestore is 'yyyy-MM-dd'. Need to add a day because of timezone issues.
  const initialDateParts = booking.date.split('-').map(p => parseInt(p, 10));
  const initialDate = new Date(initialDateParts[0], initialDateParts[1] - 1, initialDateParts[2]);

  const [editedDate, setEditedDate] = useState<Date | undefined>(initialDate);
  const [editedTime, setEditedTime] = useState(booking.time);
  const [selectedDriver, setSelectedDriver] = useState(booking.driverEmail);
  const [selectedVehicle, setSelectedVehicle] = useState(booking.vehicle);
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveChanges = async () => {
    if (!editedDate || !selectedDriver || !editedTime || !selectedVehicle) {
      toast({ variant: 'destructive', title: 'Error', description: 'Date, time, driver, and vehicle are required.' });
      return;
    }

    setIsSaving(true);
    const bookingRef = doc(db, 'bookings', booking.id);
    try {
      await updateDoc(bookingRef, {
        date: format(editedDate, 'yyyy-MM-dd'),
        time: editedTime,
        driverEmail: selectedDriver,
        vehicle: selectedVehicle,
      });
      toast({ title: 'Success', description: 'Booking updated successfully.' });
      onClose();
    } catch (error) {
      console.error('Error updating booking:', error);
      const errorMessage = (error instanceof Error) ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Update Error',
        description: `Could not update booking. Details: ${errorMessage}`,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-green-500 text-white">
        <DialogHeader>
          <DialogTitle className="text-green-400">Edit Booking</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <p><strong>Requestor:</strong></p><p>{booking?.name}</p>
          </div>
           <div className="space-y-2">
            <Label htmlFor="vehicle-select">Adjust Vehicle</Label>
            <Select value={selectedVehicle} onValueChange={setSelectedVehicle} disabled={isSaving}>
              <SelectTrigger id="vehicle-select" className="w-full bg-gray-800 border-gray-700">
                <SelectValue placeholder="Select a vehicle" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 text-white border-green-500">
                  <SelectItem value="HYUNDAI H100">HYUNDAI H100</SelectItem>
                  <SelectItem value="MITSUBISHI CLOSED VAN">
                    MITSUBISHI CLOSED VAN
                  </SelectItem>
                  <SelectItem value="Mobilio">Mobilio</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date-select">Adjust Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  disabled={isSaving}
                  className={cn(
                    "w-full justify-start text-left font-normal bg-gray-800 text-white hover:bg-gray-700 hover:text-white",
                    !editedDate && "text-muted-foreground"
                  )}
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
                  disabled={isSaving}
                />
              </PopoverContent>
            </Popover>
          </div>
           <div className="space-y-2">
             <Label htmlFor="time-input">Adjust Time</Label>
             <Input
                id="time-input"
                type="time"
                value={editedTime}
                onChange={(e) => setEditedTime(e.target.value)}
                className="w-full bg-gray-800"
                disabled={isSaving}
              />
           </div>
          <div className="space-y-2">
            <Label htmlFor="driver-select">Assign Driver</Label>
            <Select value={selectedDriver} onValueChange={setSelectedDriver} disabled={isSaving}>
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
            <Button type="button" variant="ghost" disabled={isSaving}>Cancel</Button>
          </DialogClose>
          <Button type="button" className="bg-green-500 hover:bg-green-600 text-black" onClick={handleSaveChanges} disabled={!selectedDriver || !editedDate || !editedTime || !selectedVehicle || isSaving}>
            {isSaving ? <LoaderCircle className="animate-spin" /> : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
