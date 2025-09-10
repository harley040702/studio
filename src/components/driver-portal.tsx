
'use client';

import { useState } from 'react';
import BookingCalendar from './booking-calendar';
import BookingModal from './booking-modal';
import { useAuth } from '@/contexts/auth-context';
import { useBookings } from '@/hooks/use-bookings';
import { AlertCircle, CheckCircle, LoaderCircle } from 'lucide-react';
import { doc, updateDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRequests } from '@/hooks/use-requests';
import { notifyOfCompletion } from '@/ai/flows/booking-notifications-flow';

export default function DriverPortal() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const { bookings: allBookings, loading: bookingsLoading, error: bookingsError } = useBookings();
  const { requests, loading: requestsLoading, error: requestsError } = useRequests();

  const [activeTab, setActiveTab] = useState('trips');
  const [modalData, setModalData] = useState<{date: string, bookings: any[] } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isCompleting, setIsCompleting] = useState<string | null>(null);

  const assignedTrips = currentUser ? allBookings.filter(b => b.driverEmail === currentUser.email && b.status !== 'completed') : [];
  const completedTrips = currentUser ? allBookings.filter(b => b.driverEmail === currentUser.email && b.status === 'completed') : [];


  const handleOpenModal = (date: string, bookings: any[]) => {
    const tripsForDay = allBookings.filter(trip => new Date(trip.date).toDateString() === date);
    setModalData({ date, bookings: tripsForDay });
  }

  const handleCloseModal = () => {
    setModalData(null);
  }

  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);
  };

  const handleChecklistChange = async (tripId: string, checklist: any, key: string, value: boolean) => {
    const updatedChecklist = { ...checklist, [key]: value };
    try {
      await updateDoc(doc(db, 'bookings', tripId), { checklist: updatedChecklist });
      toast({ title: 'Success', description: 'Checklist updated.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update checklist.' });
    }
  };

  const handleMarkAsDone = async (tripId: string) => {
    const trip = allBookings.find(t => t.id === tripId);
    if(!trip) return;

    setIsCompleting(tripId);
    try {
      const completionTime = serverTimestamp();
      await updateDoc(doc(db, 'bookings', tripId), {
        status: 'completed',
        completedAt: completionTime,
      });
      toast({ title: 'Trip Completed!', description: 'You have marked the trip as complete.' });

      // Send notifications
      try {
        await notifyOfCompletion({
            bookingId: trip.id,
            userEmail: trip.submittedBy,
            vehicle: trip.vehicle,
            destination: trip.destination,
            completedAt: new Date().toLocaleString(), // Use current time for notification
        });
      } catch (notificationError) {
          console.error('Failed to send completion notification:', notificationError);
      }

    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not complete the trip.' });
    } finally {
        setIsCompleting(null);
    }
  };

  const loading = bookingsLoading || requestsLoading;
  const error = bookingsError || requestsError;

  return (
    <>
      <div id="driverTabs" className="w-full mb-6 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center bg-gray-900/80 p-2 rounded-lg">
          <Button
              id="tabTrips"
              onClick={() => setActiveTab('trips')}
              variant={activeTab === 'trips' ? 'default' : 'ghost'}
              className={`w-full ${activeTab === 'trips' ? 'active-tab' : 'text-white'}`}
          >
              My Assigned Trips
          </Button>
          <Button
              id="tabDriverCalendar"
              onClick={() => setActiveTab('calendar')}
              variant={activeTab === 'calendar' ? 'default' : 'ghost'}
              className={`w-full ${activeTab === 'calendar' ? 'active-tab' : 'text-white'}`}
          >
              Vehicle Booking Calendar
          </Button>
      </div>

      {activeTab === 'trips' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 bg-opacity-80 p-4 sm:p-6 rounded-2xl card-style">
                <h2 className="text-xl font-bold text-green-400 mb-4 text-center">Upcoming Trips</h2>
                <ul id="driverTripList" className="space-y-3 max-h-[70vh] overflow-y-auto">
                    {loading && <li className="text-center text-gray-400">Loading trips...</li>}
                    {error && <li className="text-center text-red-400 flex items-center justify-center gap-2"><AlertCircle size={18}/>Could not load trips.</li>}
                    {!loading && assignedTrips.length === 0 && <li className="text-center text-gray-400">No assigned trips.</li>}
                    {!loading && assignedTrips.map(trip => (
                        <li key={trip.id} className="p-3 rounded-lg bg-gray-800 space-y-2">
                           <div className="flex justify-between items-center">
                             <p className="font-bold">{trip.vehicle} - {trip.purpose}</p>
                             {trip.status === 'completed' && <CheckCircle className="text-green-500" />}
                           </div>
                           <p className="text-sm"><strong>Project:</strong> {trip.project}</p>
                           <p className="text-sm"><strong>Requestor:</strong> {trip.name}</p>
                           <p className="text-sm"><strong>Destination:</strong> {trip.destination}</p>
                           <p className="text-xs text-gray-400">{new Date(trip.date).toDateString()} at {trip.time}</p>
                           
                           {trip.descriptions && trip.descriptions.length > 0 && (
                             <div className="border-t border-gray-700 pt-2 mt-2">
                                <h4 className="text-sm font-semibold text-green-400 mb-1">Items:</h4>
                                <ul className="text-xs list-disc list-inside space-y-1 text-gray-300">
                                  {trip.descriptions.map((item, index) => (
                                    <li key={index}>
                                      {item.qty}x {item.description}
                                      {item.remarks && ` (${item.remarks})`}
                                    </li>
                                  ))}
                                </ul>
                             </div>
                           )}

                           <div className="my-2 space-y-1 border-t border-gray-700 pt-2">
                                {Object.entries(trip.checklist || {}).map(([key, value]) => (
                                    <label key={key} className="flex items-center gap-2 text-xs">
                                        <input 
                                            type="checkbox" 
                                            checked={!!value}
                                            onChange={(e) => handleChecklistChange(trip.id, trip.checklist, key, e.target.checked)}
                                            className="accent-green-500"
                                            disabled={isCompleting === trip.id}
                                        />
                                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                    </label>
                                ))}
                           </div>

                           <Button 
                             onClick={() => handleMarkAsDone(trip.id)}
                             disabled={trip.status === 'completed' || !!isCompleting}
                             size="sm"
                             className="w-full mt-2"
                            >
                              {isCompleting === trip.id ? <LoaderCircle className="animate-spin" /> : trip.status === 'completed' ? 'Completed' : 'Mark as Done'}
                           </Button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-gray-900 bg-opacity-80 p-4 sm:p-6 rounded-2xl card-style">
                <h2 className="text-xl font-bold text-green-400 mb-4 text-center">Completed Trips</h2>
                <ul id="driverCompletedTripList" className="space-y-3 max-h-[70vh] overflow-y-auto">
                    {loading && <li className="text-center text-gray-400">Loading trips...</li>}
                    {error && <li className="text-center text-red-400 flex items-center justify-center gap-2"><AlertCircle size={18}/>Could not load trips.</li>}
                    {!loading && completedTrips.length === 0 && <li className="text-center text-gray-400">No completed trips.</li>}
                    {!loading && completedTrips.map(trip => (
                         <li key={trip.id} className="p-3 rounded-lg bg-gray-800 opacity-70">
                           <div className="flex justify-between items-center">
                             <p className="font-bold">{trip.vehicle} - {trip.purpose}</p>
                             <CheckCircle className="text-green-500" />
                           </div>
                           <p className="text-sm">{trip.name} to {trip.destination}</p>
                           <p className="text-xs text-gray-400">{new Date(trip.date).toDateString()} at {trip.time}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="max-w-3xl mx-auto">
          <BookingCalendar 
            onDayClick={handleOpenModal} 
            selectedDate={selectedDate}
            onDateChange={handleDateChange} 
            bookings={allBookings}
            requests={requests}
          />
        </div>
      )}

      {modalData && <BookingModal date={modalData.date} bookings={modalData.bookings} onClose={handleCloseModal} onEdit={() => {}} />}
    </>
  );
}
