
'use server';
/**
 * @fileOverview A flow to handle sending notifications.
 *
 * - notifyAdminOfNewRequest - A function to send an email notification to admins for a new booking request.
 * - NewRequestNotificationInput - The input type for the notifyAdminOfNewRequest function.
 */

import { ai } from '@/ai/genkit';
import { adminEmails } from '@/contexts/auth-context';
import { z } from 'genkit';

// This schema can be expanded with more details from the booking form if needed for the email template.
const NewRequestNotificationInputSchema = z.object({
  requestId: z.string().describe('The ID of the new request document in Firestore.'),
  name: z.string().describe('The name of the person who submitted the request.'),
  date: z.string().describe('The requested date for the booking.'),
  time: z.string().describe('The requested time for the booking.'),
  vehicle: z.string().describe('The vehicle requested.'),
  destination: z.string().describe('The destination for the trip.'),
});

export type NewRequestNotificationInput = z.infer<typeof NewRequestNotificationInputSchema>;

export async function notifyAdminOfNewRequest(input: NewRequestNotificationInput): Promise<void> {
  return sendNotificationFlow(input);
}


const sendNotificationFlow = ai.defineFlow(
  {
    name: 'sendNotificationFlow',
    inputSchema: NewRequestNotificationInputSchema,
    outputSchema: z.void(),
  },
  async (requestDetails) => {
    console.log(`A new booking request was submitted. 
      Details: ${JSON.stringify(requestDetails, null, 2)}
      Sending email to admins: ${adminEmails.join(', ')}`);

    // =================================================================
    // DEVELOPER ACTION REQUIRED
    // =================================================================
    // This is a placeholder for a real email-sending implementation.
    // You would integrate a service like SendGrid, Resend, Nodemailer, etc. here.
    //
    // Example using a fictional email service:
    /*
    const emailService = new EmailService(process.env.EMAIL_API_KEY);

    for (const adminEmail of adminEmails) {
      await emailService.send({
        to: adminEmail,
        from: 'noreply@your-app.com',
        subject: `New Booking Request from ${requestDetails.name}`,
        html: `
          <h1>New Booking Request</h1>
          <p>A new logistics request has been submitted and is awaiting your approval.</p>
          <ul>
            <li><strong>Requestor:</strong> ${requestDetails.name}</li>
            <li><strong>Vehicle:</strong> ${requestDetails.vehicle}</li>
            <li><strong>Date:</strong> ${requestDetails.date} at ${requestDetails.time}</li>
            <li><strong>Destination:</strong> ${requestDetails.destination}</li>
          </ul>
          <p>Please log in to the admin portal to approve or reject this request.</p>
        `
      });
    }
    */
    // =================================================================
  }
);
