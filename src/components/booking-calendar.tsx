
'use client';
import { Calendar } from '@/components/ui/calendar';
import type { Booking } from '@/hooks/use-bookings';
import type { Request } from '@/hooks/use-requests';

interface BookingCalendarProps {
    onDayClick: (date: string, bookings: (Booking | Request)[]) => void;
    selectedDate: Date | undefined;
    onDateChange: (date: Date | undefined) => void;
    bookings: Booking[];
    requests: Request[];
}


export default function BookingCalendar({onDayClick, selectedDate, onDateChange, bookings, requests}: BookingCalendarProps) {

  const handleDayClick = (date: Date | undefined) => {
    if(!date) return;
    const dateString = date.toDateString();
    
    const relevantBookings = bookings.filter(b => new Date(b.date).toDateString() === dateString);
    const relevantRequests = requests.filter(r => new Date(r.date).toDateString() === dateString && r.status === 'pending');

    onDayClick(date.toDateString(), [...relevantBookings, ...relevantRequests]);
  }

  const bookedDays = bookings.map(b => new Date(b.date));
  const requestedDays = requests.filter(r => r.status === 'pending').map(r => new Date(r.date));


  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style animate-[fadeDown_1s_ease]">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        Vehicle Booking Calendar
      </h2>
      <Calendar 
        mode="single"
        selected={selectedDate}
        onSelect={(day) => {
          onDateChange(day);
          if (day) {
            handleDayClick(day);
          }
        }}
        modifiers={{ 
            booked: bookedDays,
            requested: requestedDays
        }}
        modifiersStyles={{ 
            booked: { border: '2px solid #22c55e' },
            requested: { border: '2px dashed #f59e0b' }
        }}
        className="text-white w-full"
        classNames={{
            root: "w-full",
            months: "w-full",
            month: "w-full",
            table: "w-full",
            caption_label: "text-white text-lg font-bold",
            nav_button: "text-white h-8 w-8 hover:bg-green-800 rounded-full",
            head_cell: "text-green-400 font-semibold w-full",
            row: "w-full flex justify-around",
            cell: "w-full",
            day: "h-12 w-full text-base text-white rounded-full hover:bg-green-700 transition-colors",
            day_today: "bg-green-500/80 text-black font-bold",
            day_selected: "bg-green-600 text-black focus:bg-green-600"
        }}
       />
        <div className="mt-4 flex justify-center items-center gap-4 text-xs text-white">
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-green-500 rounded-full"></div>
                <span>Approved</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-dashed border-yellow-500 rounded-full"></div>
                <span>Pending</span>
            </div>
        </div>
    </div>
  );
}
