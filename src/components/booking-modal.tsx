
'use client';

import { Button } from "./ui/button";
import type { Booking } from "@/hooks/use-bookings";
import type { Request } from "@/hooks/use-requests";
import { useAuth } from "@/contexts/auth-context";
import { Pencil } from "lucide-react";

interface BookingModalProps {
    date: string;
    bookings: (Booking | Request)[];
    onClose: () => void;
    onEdit: (booking: Booking) => void;
}

function isBooking(item: Booking | Request): item is Booking {
    return 'driverEmail' in item;
}

export default function BookingModal({ date, bookings, onClose, onEdit }: BookingModalProps) {
    const { isAdmin } = useAuth();
    
    return (
        <div style={{display: 'flex'}} className="modal">
            <div className="modal-content">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-green-400">Bookings for <span id="modalDate">{date}</span></h3>
                    <button onClick={onClose} className="text-red-500 font-bold text-xl">&times;</button>
                </div>
                <div id="modalBookings" className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {bookings.length === 0 && <p className="text-gray-400">No bookings or requests for this date.</p>}
                    {bookings.map((booking, index) => (
                        <div key={index} className="p-3 bg-gray-800 rounded-lg border border-gray-700 space-y-2">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-base">{booking.vehicle} <span className="font-normal text-gray-400">({booking.purpose})</span></p>
                                    <p className="text-sm text-gray-300">For: {booking.project}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                     <span className={`px-2 py-1 text-xs rounded-full ${
                                        booking.status === 'approved' ? 'bg-green-500 text-black' :
                                        booking.status === 'completed' ? 'bg-blue-500 text-white' :
                                        booking.status === 'rejected' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'
                                    }`}>
                                        {booking.status}
                                    </span>
                                    {isAdmin && isBooking(booking) && booking.status !== 'completed' && (
                                        <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => onEdit(booking)}>
                                            <Pencil size={14} />
                                        </Button>
                                    )}
                                </div>
                            </div>

                            <div className="text-sm space-y-1">
                                <p><strong>Time:</strong> {booking.time}</p>
                                <p><strong>Requestor:</strong> {booking.name}</p>
                                <p><strong>Destination:</strong> {booking.destination}</p>
                                {isBooking(booking) && <p><strong>Driver:</strong> {booking.driverEmail}</p>}
                            </div>

                            {booking.descriptions && booking.descriptions.length > 0 && (
                                <div className="border-t border-gray-700 pt-2">
                                <h4 className="text-sm font-semibold text-green-400 mb-1">Additional Details:</h4>
                                <ul className="text-xs list-disc list-inside space-y-1 text-gray-300 pl-4">
                                  {booking.descriptions.map((item, itemIndex) => (
                                    <li key={itemIndex}>
                                      {item.qty}x {item.description}
                                      {item.remarks && <span className="text-gray-400"> ({item.remarks})</span>}
                                    </li>
                                  ))}
                                </ul>
                               </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex justify-end mt-6">
                    <Button onClick={onClose} id="saveModalChanges" className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600">Close</Button>
                </div>
            </div>
        </div>
    );
}
