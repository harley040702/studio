
'use client';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, QueryConstraint } from 'firebase/firestore';

export interface Booking {
    id: string;
    name: string;
    project: string;
    destination: string;
    date: string;
    time: string;
    purpose: string;
    vehicle: string;
    plate: string;
    descriptions: any[];
    status: 'approved' | 'completed';
    submittedBy: string;
    driverEmail: string;
    checklist: Record<string, boolean>;
    requestId: string;
}

interface UseBookingsQuery {
    driverEmail?: string;
    status?: 'approved' | 'completed';
}

export const useBookings = (queryConstraints: UseBookingsQuery = {}) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const constraints: QueryConstraint[] = [];
        if (queryConstraints.driverEmail) {
            constraints.push(where('driverEmail', '==', queryConstraints.driverEmail));
        }
        if (queryConstraints.status) {
            constraints.push(where('status', '==', queryConstraints.status));
        } else {
             constraints.push(where('status', 'in', ['approved', 'completed']));
        }
        
        const q = query(collection(db, 'bookings'), ...constraints);

        const unsubscribe = onSnapshot(q, 
            (querySnapshot) => {
                const bookingsData: Booking[] = [];
                querySnapshot.forEach((doc) => {
                    bookingsData.push({ id: doc.id, ...doc.data() } as Booking);
                });
                setBookings(bookingsData);
                setLoading(false);
            }, 
            (err) => {
                console.error(err);
                setError(err);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [queryConstraints.driverEmail, queryConstraints.status]);

    return { bookings, loading, error };
};
