// src/pages/api/submit-quote.ts
import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const data = await request.formData();
  
  const firstName = data.get('firstName');
  const lastName = data.get('lastName');
  const email = data.get('email');
  const phone = data.get('phone');
  const style = data.get('style');
  const colour = data.get('colour');
  const size = data.get('size');
  const placement = data.get('placement');
  const idea = data.get('idea');
  const timeframe = data.get('timeframe');
  const code = data.get('code');

  // Here you can integrate an email service provider like Resend, SendGrid, or Nodemailer:
  // e.g., await sendEmail({ to: 'tattoo@flamewiseink.ca', subject: 'New Quote Request', ... })
  console.log('New Quote Submission:', { firstName, lastName, email, phone, style, colour, size, placement, idea, timeframe, code });

  // Redirect client to thank-you page
  return redirect('/thank-you');
};