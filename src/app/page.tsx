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

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDriver, setIsDriver] = useState(false);
  const [activeTab, setActiveTab] = useState('calendar');
  const [modalData, setModalData] = useState<{date: string, bookings: any[] } | null>(null);


  // Dummy login handler
  const handleLogin = (role: 'user' | 'admin' | 'driver') => {
    setIsLoggedIn(true);
    if (role === 'admin') {
      setIsAdmin(true);
    }
    if(role === 'driver') {
      setIsDriver(true)
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setIsDriver(false);
  };
  
  const handleOpenModal = (date: string, bookings: any[]) => {
    setModalData({date, bookings});
  }

  const handleCloseModal = () => {
    setModalData(null);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      {!isLoggedIn ? (
        <main
          id="loginSection"
          className="flex-grow flex items-center justify-center px-4 py-8"
        >
          <LoginForm onLogin={handleLogin} />
        </main>
      ) : (
        <main
          id="appSection"
          className="flex-grow flex flex-col lg:flex-row items-start justify-center gap-8 px-4 py-8 w-full"
        >
          {isAdmin && (
            <div
              id="adminTabs"
              className="w-full mb-6 flex gap-4 justify-center"
            >
              <Button
                id="tabCalendar"
                onClick={() => setActiveTab('calendar')}
                className={activeTab === 'calendar' ? 'active-tab' : ''}
              >
                Calendar View
              </Button>
              <Button
                id="tabManage"
                onClick={() => setActiveTab('manage')}
                className={activeTab === 'manage' ? 'active-tab' : ''}
              >
                Manage Requests
              </Button>
            </div>
          )}

          <div
            id="calendarView"
            className={`flex-grow lg:flex-grow-0 lg:w-full max-w-md ${
              isAdmin && activeTab !== 'calendar' ? 'hidden' : ''
            }`}
          >
            <BookingForm />
          </div>

          <div className="flex flex-col gap-6 w-full max-w-4xl">
            <BookingCalendar onDayClick={handleOpenModal} />
            
            {isAdmin && activeTab === 'manage' && <ManageRequests />}
            
            {!isAdmin && !isDriver && <BookingHistory />}

            {isDriver && <DriverPortal />}
          </div>
          {modalData && <BookingModal date={modalData.date} bookings={modalData.bookings} onClose={handleCloseModal} />}
        </main>
      )}
    </div>
  );
}
