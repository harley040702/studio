
'use client';

import { useState } from 'react';
import BookingCalendar from './booking-calendar';
import BookingModal from './booking-modal';

const trips: any[] = [];

export default function DriverPortal() {
  const [modalData, setModalData] = useState<{date: string, bookings: any[] } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleOpenModal = (date: string, bookings: any[]) => {
    // For drivers, we'll filter trips for the selected date.
    const tripsForDay = trips.filter(trip => new Date(trip.date).toDateString() === date);
    const bookingsForDay = tripsForDay.map(trip => ({
        time: "All Day",
        name: trip.name,
        purpose: "Assigned Trip"
    }));
    setModalData({date, bookings: bookingsForDay.length > 0 ? bookingsForDay : bookings});
  }

  const handleCloseModal = () => {
    setModalData(null);
  }

  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 flex flex-col gap-8">
            <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
                <h2 className="text-xl font-bold text-green-400 mb-4 text-center">My Assigned Trips</h2>
                <ul id="driverTripList" className="space-y-3">
                    {trips.length > 0 ? (
                        trips.map(trip => (
                            <li key={trip.id} className="p-3 rounded-lg bg-gray-800">{trip.name}</li>
                        ))
                    ) : (
                        <li className="text-center text-gray-400">No assigned trips.</li>
                    )}
                </ul>
            </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-8">
            <BookingCalendar 
              onDayClick={handleOpenModal} 
              selectedDate={selectedDate}
              onDateChange={handleDateChange} 
            />
        </div>

        {modalData && <BookingModal date={modalData.date} bookings={modalData.bookings} onClose={handleCloseModal} />}
    </div>
  );
}
