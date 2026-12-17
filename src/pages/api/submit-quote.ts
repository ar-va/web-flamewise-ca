// src/pages/api/submit-quote.ts
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { Resend } from 'resend';

// Runs on the Worker for each submission (the pages around it are pre-rendered).
export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  // RESEND_API_KEY: a secret on the Worker (`npx wrangler secret put RESEND_API_KEY`), locally in .dev.vars or .env.
  const resend = new Resend((env as { RESEND_API_KEY?: string }).RESEND_API_KEY || 're_your_api_key_here');
  const data = await request.formData();
  
  const firstName = data.get('firstName');
  const lastName = data.get('lastName');
  const email = data.get('email');
  const countryCode = data.get('countryCode');
  const phone = data.get('phone');
  const style = data.get('style');
  const colour = data.get('colour');
  const size = data.get('size');
  const placement = data.get('placement');
  const idea = data.get('idea');
  const timeframe = data.get('timeframe');
  const code = data.get('code');

  try {
    // Send email via Resend to tattoo@flamewiseink.ca
    await resend.emails.send({
      from: 'Flame Wise Ink Form <onboarding@resend.dev>', // Update this to your verified domain email later if desired
      to: 'tattoo@flamewiseink.ca',
      subject: `New Tattoo Inquiry from ${firstName} ${lastName} (${style})`,
      html: `
        <h2>New Consultation / Tattoo Inquiry</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${countryCode} ${phone}</p>
        <hr />
        <p><strong>Tattoo Style:</strong> ${style}</p>
        <p><strong>Colour:</strong> ${colour}</p>
        <p><strong>Size:</strong> ${size}</p>
        <p><strong>Placement:</strong> ${placement}</p>
        <p><strong>Timeframe:</strong> ${timeframe || 'Not specified'}</p>
        <p><strong>Promo Code:</strong> ${code || 'None'}</p>
        <hr />
        <p><strong>Idea Description:</strong></p>
        <p>${idea}</p>
      `,
    });
  } catch (error) {
    console.error('Failed to send email:', error);
  }

  // Redirect client to thank-you page
  return redirect('/thank-you');
};