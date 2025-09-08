
'use client';

import { useState } from 'react';
import Header from '@/components/layout/header';
import LoginForm from '@/components/login-form';
import BookingForm from '@/components/booking-form';
import BookingCalendar from '@/components/booking-calendar';
import ManageRequests from '@/components/manage-requests';
import BookingHistory from '@/components/booking-history';
import DriverPortal from '@/components/driver-portal';
import { Button } from '@/components/ui/button';
import BookingModal from '@/components/booking-modal';
import EditBookingDialog from '@/components/edit-booking-dialog';
import { useAuth } from '@/contexts/auth-context';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useBookings } from '@/hooks/use-bookings';
import { useRequests } from '@/hooks/use-requests';
import type { Booking } from '@/hooks/use-bookings';

export default function Home() {
  const { currentUser, isAdmin, isDriver, loading } = useAuth();
  const { bookings, loading: bookingsLoading, error: bookingsError } = useBookings();
  const { requests, loading: requestsLoading, error: requestsError } = useRequests();

  const [adminActiveTab, setAdminActiveTab] = useState('calendar');
  const [userActiveTab, setUserActiveTab] = useState('booking');
  const [modalData, setModalData] = useState<{date: string, bookings: any[] } | null>(null);
  const [editBookingData, setEditBookingData] = useState<Booking | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };
  
  const handleOpenModal = (date: string, bookings: any[]) => {
    setModalData({date, bookings});
  }

  const handleCloseModal = () => {
    setModalData(null);
  }

  const handleOpenEditDialog = (booking: Booking) => {
    setEditBookingData(booking);
    // We can close the daily modal when the edit dialog opens
    setModalData(null);
  };

  const handleCloseEditDialog = () => {
    setEditBookingData(null);
  };


  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  };
  
  if (loading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header isLoggedIn={!!currentUser} onLogout={handleLogout} isAdmin={isAdmin} isDriver={isDriver} userEmail={currentUser?.email}/>
      {!currentUser ? (
        <main
          id="loginSection"
          className="flex-grow flex items-center justify-center px-4 py-8"
        >
          <LoginForm />
        </main>
      ) : (
        <main
          id="appSection"
          className="flex-grow w-full max-w-7xl mx-auto p-4 md:p-6"
        >
          {isDriver ? (
            <DriverPortal />
          ) : isAdmin ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* Left Column */}
              <div className="md:col-span-1 flex flex-col gap-6">
                <BookingForm selectedDate={selectedDate} onDateChange={setSelectedDate}/>
              </div>

              {/* Right Column */}
              <div className="md:col-span-2 flex flex-col gap-6">
                  <div
                    id="adminTabs"
                    className="w-full mb-2 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center bg-gray-900/80 p-2 rounded-lg"
                  >
                    <Button
                      id="tabCalendar"
                      onClick={() => setAdminActiveTab('calendar')}
                      variant={adminActiveTab === 'calendar' ? 'default' : 'ghost'}
                      className={`w-full ${adminActiveTab === 'calendar' ? 'active-tab' : 'text-white'}`}
                    >
                      Calendar View
                    </Button>
                    <Button
                      id="tabManage"
                      onClick={() => setAdminActiveTab('manage')}
                      variant={adminActiveTab === 'manage' ? 'default' : 'ghost'}
                      className={`w-full ${adminActiveTab === 'manage' ? 'active-tab' : 'text-white'}`}
                    >
                      Manage Requests
                    </Button>
                  </div>
                  {adminActiveTab === 'calendar' && (
                    <BookingCalendar 
                      onDayClick={handleOpenModal} 
                      selectedDate={selectedDate}
                      onDateChange={handleDateSelect} 
                      bookings={bookings}
                      requests={requests}
                    />
                  )}
                  {adminActiveTab === 'manage' && <ManageRequests />}
              </div>
            </div>
          ) : (
            <>
               <div
                  id="userTabs"
                  className="w-full mb-6 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center bg-gray-900/80 p-2 rounded-lg"
                >
                  <Button
                    id="tabBooking"
                    onClick={() => setUserActiveTab('booking')}
                    variant={userActiveTab === 'booking' ? 'default' : 'ghost'}
                    className={`w-full ${userActiveTab === 'booking' ? 'active-tab' : 'text-white'}`}
                  >
                    Request Booking
                  </Button>
                  <Button
                    id="tabUserCalendar"
                    onClick={() => setUserActiveTab('calendar')}
                    variant={userActiveTab === 'calendar' ? 'default' : 'ghost'}
                    className={`w-full ${userActiveTab === 'calendar' ? 'active-tab' : 'text-white'}`}
                  >
                    Vehicle Booking Calendar
                  </Button>
                  <Button
                    id="tabHistory"
                    onClick={() => setUserActiveTab('history')}
                    variant={userActiveTab === 'history' ? 'default' : 'ghost'}
                    className={`w-full ${userActiveTab === 'history' ? 'active-tab' : 'text-white'}`}
                  >
                    My Booking History
                  </Button>
                </div>
                {userActiveTab === 'booking' && (
                  <div className="max-w-2xl mx-auto">
                    <BookingForm selectedDate={selectedDate} onDateChange={setSelectedDate}/>
                  </div>
                )}
                {userActiveTab === 'calendar' && (
                  <div className="max-w-3xl mx-auto">
                    <BookingCalendar 
                      onDayClick={handleOpenModal} 
                      selectedDate={selectedDate}
                      onDateChange={handleDateSelect} 
                      bookings={bookings}
                      requests={requests}
                    />
                  </div>
                )}
                {userActiveTab === 'history' && (
                   <div className="max-w-2xl mx-auto">
                      <BookingHistory />
                   </div>
                )}
            </>
          )}
          {modalData && <BookingModal date={modalData.date} bookings={modalData.bookings} onClose={handleCloseModal} onEdit={handleOpenEditDialog} />}
          {editBookingData && <EditBookingDialog booking={editBookingData} onClose={handleCloseEditDialog} />}
        </main>
      )}
    </div>
  );
}
