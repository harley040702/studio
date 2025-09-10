
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { notifyAdminOfNewRequest } from '@/ai/flows/send-notification-flow';


interface BookingFormProps {
  selectedDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
}

export default function BookingForm({ selectedDate, onDateChange }: BookingFormProps) {
    const { toast } = useToast();
    const { currentUser } = useAuth();
    const [showOtherPurpose, setShowOtherPurpose] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [descriptionRows, setDescriptionRows] = useState([
        { description: '', qty: 1, remarks: '' },
    ]);

    const handleAddRow = () => {
        setDescriptionRows([
        ...descriptionRows,
        { description: '', qty: 1, remarks: '' },
        ]);
    };

    const handleDescriptionChange = (index: number, field: string, value: string | number) => {
        const newRows = [...descriptionRows];
        (newRows[index] as any)[field] = value;
        setDescriptionRows(newRows);
    };

    const handlePurposeChange = (value: string) => {
        setShowOtherPurpose(value === 'Others');
    };
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        if(!currentUser) {
            toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in to book.' });
            return;
        }

        if (!selectedDate) {
          toast({ variant: 'destructive', title: 'Error', description: 'Please select a date for the booking.' });
          return;
        }

        setIsSubmitting(true);

        const formData = new FormData(form);
        let purpose = formData.get('purpose') as string;
        if (purpose === 'Others') {
            purpose = formData.get('otherPurpose') as string;
        }

        const vehicle = formData.get('vehicle') as string;

        const bookingRequest = {
            name: formData.get('name') as string,
            project: formData.get('project') as string,
            destination: formData.get('destination') as string,
            date: format(selectedDate, 'yyyy-MM-dd'),
            time: formData.get('time') as string,
            purpose,
            vehicle: vehicle,
            descriptions: descriptionRows.filter(r => r.description),
            status: 'pending',
            submittedBy: currentUser.email,
            submittedAt: serverTimestamp(),
        };

        if (!bookingRequest.name || !bookingRequest.project || !bookingRequest.destination || !bookingRequest.time || !bookingRequest.purpose || !bookingRequest.vehicle) {
            toast({ variant: 'destructive', title: 'Missing Information', description: 'Please fill out all required fields.' });
            setIsSubmitting(false);
            return;
        }

        try {
            const docRef = await addDoc(collection(db, 'requests'), bookingRequest);
            toast({
                title: 'Booking Submitted!',
                description: 'Your logistics appointment has been successfully requested.',
            });
            
            // Notify admin
            try {
                await notifyAdminOfNewRequest({
                    requestId: docRef.id,
                    ...bookingRequest,
                });
            } catch (notificationError) {
                console.error("Failed to send notification:", notificationError);
                // We don't show a toast here because the main action (booking) succeeded.
                // This failure should be logged for developers.
            }
            
            form.reset();
            setDescriptionRows([{ description: '', qty: 1, remarks: '' }]);
            setShowOtherPurpose(false);
            onDateChange(new Date());

        } catch (error) {
            console.error('Error submitting booking:', error);
            const errorMessage = (error instanceof Error) ? error.message : 'An unknown error occurred.';
            toast({
                variant: 'destructive',
                title: 'Submission Error',
                description: `Could not submit your booking request. Details: ${errorMessage}`,
            });
        } finally {
            setIsSubmitting(false);
        }
    }

  return (
    <div className="bg-gray-900 bg-opacity-80 p-8 rounded-2xl card-style animate-[fadeDown_0.8s_ease]">
      <h2 className="text-2xl font-bold text-green-400 mb-6 text-center">
        Book a Logistics Appointment
      </h2>
      <form id="bookingForm" className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="nameInput">Name</Label>
          <Input id="nameInput" name="name" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label htmlFor="projectInput">Project</Label>
          <Input id="projectInput" name="project" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label htmlFor="destinationInput">Destination</Label>
          <Input id="destinationInput" name="destination" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label htmlFor="dateInput">Date</Label>
           <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal bg-gray-800 text-white hover:bg-gray-700 hover:text-white",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-gray-900 border-green-500">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={onDateChange}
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
        <div>
          <Label htmlFor="timeInput">Time</Label>
          <Input id="timeInput" name="time" type="time" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Purpose</Label>
           <Select name="purpose" onValueChange={handlePurposeChange} required>
             <SelectTrigger className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white">
                <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 text-white border-green-500">
                <SelectItem value="Delivery">Delivery</SelectItem>
                <SelectItem value="Pull-Out">Pull-Out</SelectItem>
                <SelectItem value="Return">Return</SelectItem>
                <SelectItem value="Others">Others</SelectItem>
            </SelectContent>
           </Select>
          {showOtherPurpose && (
            <Input
              type="text"
              id="otherPurpose"
              name="otherPurpose"
              placeholder="Please specify"
              className="mt-2 w-full px-3 py-2 rounded-lg bg-gray-800 text-white"
              required={showOtherPurpose}
            />
          )}
        </div>
        <div id="descriptionSection" className="mt-4">
          <h3 className="text-lg text-green-400 mb-2">Additional Details</h3>
          <table className="w-full text-sm text-left text-gray-400 border-separate border-spacing-y-2">
            <thead className="text-gray-300">
              <tr>
                <th className="p-2 text-left">Description</th>
                <th className="p-2 text-left">Quantity</th>
                <th className="p-2 text-left">Remarks</th>
              </tr>
            </thead>
            <tbody id="descriptionTableBody">
              {descriptionRows.map((row, index) => (
                <tr key={index}>
                  <td className="p-1">
                    <Input type="text" placeholder="Description" className="bg-gray-800" value={row.description} onChange={(e) => handleDescriptionChange(index, 'description', e.target.value)} />
                  </td>
                  <td className="p-1">
                    <Input type="number" placeholder="Qty" className="w-20 bg-gray-800" value={row.qty} onChange={(e) => handleDescriptionChange(index, 'qty', parseInt(e.target.value))}/>
                  </td>
                  <td className="p-1">
                    <Input type="text" placeholder="Remarks" className="bg-gray-800" value={row.remarks} onChange={(e) => handleDescriptionChange(index, 'remarks', e.target.value)}/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button
            type="button"
            id="addDescriptionRowBtn"
            onClick={handleAddRow}
            variant="outline"
            className="mt-2 text-green-400 border-green-400 hover:bg-green-900 hover:text-green-300"
          >
            + Add Row
          </Button>
        </div>
        <div>
          <Label>Vehicle</Label>
           <Select name="vehicle" required>
            <SelectTrigger className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white">
                <SelectValue placeholder="Select vehicle"/>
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
        <Button
          type="submit"
          className="w-full py-3 text-lg rounded-lg bg-green-500 hover:bg-green-600 text-black font-bold shadow-lg"
          disabled={isSubmitting}
        >
           {isSubmitting ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Book Appointment'
          )}
        </Button>
      </form>
    </div>
  );
}
