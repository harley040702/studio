'use client';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface BookingCalendarProps {
    onDayClick: (date: string, bookings: any[]) => void;
}


export default function BookingCalendar({onDayClick}: BookingCalendarProps) {

  const handleDayClick = (date: Date | undefined) => {
    if(!date) return;
    // In a real app, you would fetch bookings for this date
    const bookings = [
        {time: "10:00", name: "John Doe", purpose: "Delivery"},
        {time: "14:30", name: "Jane Smith", purpose: "Pickup"}
    ];
    onDayClick(date.toDateString(), bookings);
  }

  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style animate-[fadeDown_1s_ease]">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        Vehicle Booking Calendar
      </h2>
      <Calendar 
        onDayClick={handleDayClick}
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
    </div>
  );
}
