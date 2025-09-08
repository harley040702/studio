
'use client';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, QueryConstraint } from 'firebase/firestore';

export interface Request {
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
    status: 'pending' | 'approved' | 'rejected';
    submittedBy: string;
    bookingId?: string;
}

interface UseRequestsQuery {
    status?: 'pending' | 'approved' | 'rejected';
    submittedBy?: string;
}

export const useRequests = (queryConstraints: UseRequestsQuery = {}) => {
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let q = query(collection(db, 'requests'));
        const constraints: QueryConstraint[] = [];

        if (queryConstraints.status) {
            constraints.push(where('status', '==', queryConstraints.status));
        }
        if (queryConstraints.submittedBy) {
            constraints.push(where('submittedBy', '==', queryConstraints.submittedBy));
        }

        if(constraints.length > 0) {
            q = query(collection(db, 'requests'), ...constraints);
        }

        const unsubscribe = onSnapshot(q, 
            (querySnapshot) => {
                const requestsData: Request[] = [];
                querySnapshot.forEach((doc) => {
                    requestsData.push({ id: doc.id, ...doc.data() } as Request);
                });
                setRequests(requestsData);
                setLoading(false);
            }, 
            (err) => {
                console.error(err);
                setError(err);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [queryConstraints.status, queryConstraints.submittedBy]);

    return { requests, loading, error };
};
