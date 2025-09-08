'use client';
import { Calendar } from '@/components/ui/calendar';

interface BookingCalendarProps {
    onDayClick: (date: string, bookings: any[]) => void;
    selectedDate: Date | undefined;
    onDateChange: (date: Date | undefined) => void;
}


export default function BookingCalendar({onDayClick, selectedDate, onDateChange}: BookingCalendarProps) {

  const handleDayClick = (date: Date | undefined) => {
    if(!date) return;
    onDateChange(date);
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
        mode="single"
        selected={selectedDate}
        onSelect={handleDateSelect}
        onDayClick={handleDayClick}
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
    </div>
  );
}
