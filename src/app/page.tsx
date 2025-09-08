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
import { useAuth } from '@/contexts/auth-context';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function Home() {
  const { currentUser, isAdmin, isDriver, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('calendar');
  const [modalData, setModalData] = useState<{date: string, bookings: any[] } | null>(null);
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
          className="flex-grow w-full max-w-7xl mx-auto p-4 md:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Column */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              {!isDriver && <BookingForm selectedDate={selectedDate} onDateChange={setSelectedDate}/>}
              {!isAdmin && !isDriver && <BookingHistory />}
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {isDriver && <DriverPortal />}
              
              {!isDriver && (
                <>
                  {isAdmin && (
                    <div
                      id="adminTabs"
                      className="w-full mb-2 flex gap-4 justify-center bg-gray-900/80 p-2 rounded-lg"
                    >
                      <Button
                        id="tabCalendar"
                        onClick={() => setActiveTab('calendar')}
                        variant={activeTab === 'calendar' ? 'default' : 'ghost'}
                        className={`w-full ${activeTab === 'calendar' ? 'active-tab' : 'text-white'}`}
                      >
                        Calendar View
                      </Button>
                      <Button
                        id="tabManage"
                        onClick={() => setActiveTab('manage')}
                         variant={activeTab === 'manage' ? 'default' : 'ghost'}
                        className={`w-full ${activeTab === 'manage' ? 'active-tab' : 'text-white'}`}
                      >
                        Manage Requests
                      </Button>
                    </div>
                  )}

                  <BookingCalendar 
                    onDayClick={handleOpenModal} 
                    selectedDate={selectedDate}
                    onDateChange={handleDateSelect} 
                  />
                  
                  {isAdmin && activeTab === 'manage' && <ManageRequests />}
                </>
              )}
            </div>

          </div>
          {modalData && <BookingModal date={modalData.date} bookings={modalData.bookings} onClose={handleCloseModal} />}
        </main>
      )}
    </div>
  );
}
