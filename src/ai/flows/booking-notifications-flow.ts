
'use server';
/**
 * @fileOverview A collection of flows to handle booking-related notifications.
 * 
 * - notifyUserOfStatusChange - A function to send an email notification to a user about their request status.
 * - notifyDriverOfAssignment - A function to send an email notification to a driver about a new assignment.
 * - notifyOfCompletion - A function to send an email notification to admins and users when a trip is completed.
 */

import { ai } from '@/ai/genkit';
import { adminEmails } from '@/contexts/auth-context';
import { z } from 'genkit';

// =================================================================
// NOTIFY USER OF STATUS CHANGE (APPROVED / REJECTED)
// =================================================================

const StatusChangeNotificationInputSchema = z.object({
  userEmail: z.string().describe('The email of the user who submitted the request.'),
  requestId: z.string().describe('The ID of the request.'),
  status: z.enum(['approved', 'rejected']).describe('The new status of the request.'),
  vehicle: z.string().describe('The requested vehicle.'),
  date: z.string().describe('The requested date.'),
  rejectionReason: z.string().optional().describe('The reason for rejection, if applicable.'),
});
export type StatusChangeNotificationInput = z.infer<typeof StatusChangeNotificationInputSchema>;

export async function notifyUserOfStatusChange(input: StatusChangeNotificationInput): Promise<void> {
  return notifyUserOfStatusChangeFlow(input);
}

const notifyUserOfStatusChangeFlow = ai.defineFlow(
  {
    name: 'notifyUserOfStatusChangeFlow',
    inputSchema: StatusChangeNotificationInputSchema,
    outputSchema: z.void(),
  },
  async (details) => {
    const subject = `Your Booking Request #${details.requestId} has been ${details.status}`;
    const body = details.status === 'approved'
      ? `Good news! Your booking request for the ${details.vehicle} on ${details.date} has been approved. You can view the details in your booking history.`
      : `We're sorry, but your booking request #${details.requestId} for the ${details.vehicle} on ${details.date} has been rejected. Reason: ${details.rejectionReason || 'No reason provided.'}`;
    
    console.log(`Simulating email to ${details.userEmail}:`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}`);
    // REAL EMAIL INTEGRATION WOULD GO HERE
  }
);


// =================================================================
// NOTIFY DRIVER OF NEW ASSIGNMENT
// =================================================================

const DriverAssignmentNotificationInputSchema = z.object({
  driverEmail: z.string().describe("The assigned driver's email."),
  bookingId: z.string().describe('The ID of the new booking.'),
  vehicle: z.string().describe('The assigned vehicle.'),
  date: z.string().describe('The date of the trip.'),
  time: z.string().describe('The time of the trip.'),
  destination: z.string().describe('The destination of the trip.'),
});
export type DriverAssignmentNotificationInput = z.infer<typeof DriverAssignmentNotificationInputSchema>;

export async function notifyDriverOfAssignment(input: DriverAssignmentNotificationInput): Promise<void> {
  return notifyDriverOfAssignmentFlow(input);
}

const notifyDriverOfAssignmentFlow = ai.defineFlow(
  {
    name: 'notifyDriverOfAssignmentFlow',
    inputSchema: DriverAssignmentNotificationInputSchema,
    outputSchema: z.void(),
  },
  async (details) => {
    const subject = `New Trip Assignment: Booking #${details.bookingId}`;
    const body = `You have been assigned a new trip:\n
      - Vehicle: ${details.vehicle}\n
      - Date: ${details.date} at ${details.time}\n
      - Destination: ${details.destination}\n
      Please check the driver portal for full details.`;

    console.log(`Simulating email to ${details.driverEmail}:`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}`);
    // REAL EMAIL INTEGRATION WOULD GO HERE
  }
);


// =================================================================
// NOTIFY ADMIN/USER OF TRIP COMPLETION
// =================================================================

const CompletionNotificationInputSchema = z.object({
  userEmail: z.string().describe('The email of the user who submitted the request.'),
  bookingId: z.string().describe('The ID of the completed booking.'),
  vehicle: z.string().describe('The vehicle used for the trip.'),
  destination: z.string().describe('The destination of the trip.'),
  completedAt: z.string().describe('The timestamp when the trip was completed.'),
});
export type CompletionNotificationInput = z.infer<typeof CompletionNotificationInputSchema>;

export async function notifyOfCompletion(input: CompletionNotificationInput): Promise<void> {
    return notifyOfCompletionFlow(input);
}

const notifyOfCompletionFlow = ai.defineFlow(
    {
        name: 'notifyOfCompletionFlow',
        inputSchema: CompletionNotificationInputSchema,
        outputSchema: z.void(),
    },
    async (details) => {
        const emailsToSend = [...adminEmails, details.userEmail];
        const subject = `Trip Completed: Booking #${details.bookingId}`;
        const body = `The trip to ${details.destination} with the ${details.vehicle} has been marked as completed at ${details.completedAt}.\n
        Booking ID: ${details.bookingId}`;

        for (const email of emailsToSend) {
            console.log(`Simulating email to ${email}:`);
            console.log(`Subject: ${subject}`);
            console.log(`Body: ${body}`);
            // REAL EMAIL INTEGRATION WOULD GO HERE
        }
    }
);
