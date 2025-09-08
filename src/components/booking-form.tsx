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

export default function BookingForm() {
    const { toast } = useToast();
    const [showOtherPurpose, setShowOtherPurpose] = useState(false);
    const [descriptionRows, setDescriptionRows] = useState([
        { description: '', qty: 1, remarks: '' },
    ]);

    const handleAddRow = () => {
        setDescriptionRows([
        ...descriptionRows,
        { description: '', qty: 1, remarks: '' },
        ]);
    };

    const handlePurposeChange = (value: string) => {
        if (value === 'Others') {
        setShowOtherPurpose(true);
        } else {
        setShowOtherPurpose(false);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: 'Booking Submitted!',
            description: 'Your logistics appointment has been successfully requested.',
        });
    }

  return (
    <div className="bg-gray-900 bg-opacity-80 p-8 rounded-2xl card-style animate-[fadeDown_0.8s_ease]">
      <h2 className="text-2xl font-bold text-green-400 mb-6 text-center">
        Book a Logistics Appointment
      </h2>
      <form id="bookingForm" className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <Label>Name</Label>
          <Input id="nameInput" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Project</Label>
          <Input id="projectInput" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Destination</Label>
          <Input id="destinationInput" type="text" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Date</Label>
          <Input id="dateInput" type="date" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Time</Label>
          <Input id="timeInput" type="time" className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white" required />
        </div>
        <div>
          <Label>Purpose</Label>
           <Select onValueChange={handlePurposeChange} required>
             <SelectTrigger className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white">
                <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent>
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
              placeholder="Please specify"
              className="mt-2 w-full px-3 py-2 rounded-lg bg-gray-800 text-white"
            />
          )}
        </div>
        <div id="descriptionSection" className="mt-4">
          <h3>Additional Details</h3>
          <table className="w-full text-sm text-left text-gray-400 border border-gray-700 rounded-lg">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-2">Description</th>
                <th className="p-2">Quantity</th>
                <th className="p-2">Remarks</th>
              </tr>
            </thead>
            <tbody id="descriptionTableBody" className="bg-gray-900">
              {descriptionRows.map((row, index) => (
                <tr key={index}>
                  <td className="p-1">
                    <Input type="text" placeholder="Description" className="bg-gray-800"/>
                  </td>
                  <td className="p-1">
                    <Input type="number" placeholder="Qty" className="bg-gray-800" />
                  </td>
                  <td className="p-1">
                    <Input type="text" placeholder="Remarks" className="bg-gray-800"/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button
            type="button"
            id="addDescriptionRowBtn"
            onClick={handleAddRow}
            className="mt-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-white"
          >
            + Add Row
          </Button>
        </div>
        <div>
          <Label>Vehicle</Label>
           <Select required>
            <SelectTrigger className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white">
                <SelectValue placeholder="Select vehicle"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="HYUNDAI H100">HYUNDAI H100</SelectItem>
              <SelectItem value="MITSUBISHI CLOSED VAN">
                MITSUBISHI CLOSED VAN
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="submit"
          className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-black font-bold shadow-lg"
        >
          Book Appointment
        </Button>
      </form>
    </div>
  );
}
