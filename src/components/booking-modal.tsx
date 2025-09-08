'use client';

import { Button } from "./ui/button";

interface BookingModalProps {
    date: string;
    bookings: any[];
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
                <div id="modalBookings" className="space-y-3">
                    {bookings.map((booking, index) => (
                        <div key={index} className="p-2 bg-gray-800 rounded">
                            <p><strong>Time:</strong> {booking.time}</p>
                            <p><strong>Name:</strong> {booking.name}</p>
                            <p><strong>Purpose:</strong> {booking.purpose}</p>
                        </div>
                    ))}
                </div>
                <div className="flex justify-end mt-4">
                    <Button id="saveModalChanges" className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600">Save Changes</Button>
                </div>
            </div>
        </div>
    );
}
