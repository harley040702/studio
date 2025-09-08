
'use client';

import { Button } from "./ui/button";
import type { Booking } from "@/hooks/use-bookings";
import type { Request } from "@/hooks/use-requests";

interface BookingModalProps {
    date: string;
    bookings: (Booking | Request)[];
    onClose: () => void;
}

export default function BookingModal({ date, bookings, onClose }: BookingModalProps) {
    return (
        <div style={{display: 'flex'}} className="modal">
            <div className="modal-content">
                <div className="flex justify-between items-center mb-4">
                    <h3>Bookings for <span id="modalDate">{date}</span></h3>
                    <button onClick={onClose} className="text-red-500 font-bold">X</button>
                </div>
                <div id="modalBookings" className="space-y-3 max-h-[60vh] overflow-y-auto">
                    {bookings.length === 0 && <p className="text-gray-400">No bookings or requests for this date.</p>}
                    {bookings.map((booking, index) => (
                        <div key={index} className="p-2 bg-gray-800 rounded">
                            <div className="flex justify-between items-center">
                                <p><strong>{booking.vehicle}</strong> ({booking.purpose})</p>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                    booking.status === 'approved' ? 'bg-green-500 text-black' :
                                    booking.status === 'rejected' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'
                                }`}>
                                    {booking.status}
                                </span>
                            </div>
                            <p className="text-sm"><strong>Time:</strong> {booking.time}</p>
                            <p className="text-sm"><strong>Name:</strong> {booking.name}</p>
                            {'driverEmail' in booking && <p className="text-sm"><strong>Driver:</strong> {booking.driverEmail}</p>}
                        </div>
                    ))}
                </div>
                <div className="flex justify-end mt-4">
                    <Button onClick={onClose} id="saveModalChanges" className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600">Close</Button>
                </div>
            </div>
        </div>
    );
}
