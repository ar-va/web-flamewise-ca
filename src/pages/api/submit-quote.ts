// src/pages/api/submit-quote.ts
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { Buffer } from 'node:buffer';
import { Resend } from 'resend';

// Runs on the Worker for each submission (the pages around it are pre-rendered).
export const prerender = false;

// Visitor input goes into the email's HTML as text, so it can't add links, images or formatting.
const esc = (v: FormDataEntryValue | null) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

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
  const artist = data.get('artist');

  // Reference pictures, held to the form's own limits again here (5 files, 3 MB each, these types): a request can skip
  // the form's script.
  const files = data.getAll('files')
    .filter((f): f is File => f instanceof File && f.size > 0 && f.size <= 3 * 1024 * 1024 && /\.(jpe?g|png|pdf|webp)$/i.test(f.name))
    .slice(0, 5);
  const attachments = await Promise.all(files.map(async (f) => ({
    filename: f.name,
    content: Buffer.from(await f.arrayBuffer()).toString('base64'), // base64: the SDK would send a Buffer as a JSON array
  })));

  // Reply goes to the client. Only a complete address: Resend refuses the whole email over a bad reply-to,
  // and the browser lets through addresses like "name@gmail".
  const replyTo = typeof email === 'string' && /^[^\s@<>,"]+@[^\s@<>,"]+\.[^\s@<>,"]+$/.test(email) ? email : undefined;

  try {
    // Send email via Resend to tattoo@flamewise.ca
    const { error } = await resend.emails.send({
      from: 'Flame Wise Quote Form <quotes@notify.flamewise.ca>', // notify.flamewise.ca: verified on the Resend account
      to: 'tattoo@flamewise.ca',
      replyTo,
      attachments,
      subject: `New Tattoo Inquiry from ${firstName} ${lastName} (${style})`,
      html: `
        <h2>New Consultation / Tattoo Inquiry</h2>
        <p><strong>Name:</strong> ${esc(firstName)} ${esc(lastName)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Phone:</strong> ${esc(countryCode)} ${esc(phone)}</p>
        <hr />
        <p><strong>Artist:</strong> ${esc(artist) || 'No preference'}</p>
        <p><strong>Tattoo Style:</strong> ${esc(style)}</p>
        <p><strong>Colour:</strong> ${esc(colour)}</p>
        <p><strong>Size:</strong> ${esc(size)}</p>
        <p><strong>Placement:</strong> ${esc(placement)}</p>
        <p><strong>Timeframe:</strong> ${esc(timeframe) || 'Not specified'}</p>
        <p><strong>Promo or gift card code:</strong> ${esc(code) || 'None'}</p>
        <p><strong>Reference pictures:</strong> ${files.length ? `${files.length} attached` : 'None'}</p>
        <hr />
        <p><strong>Idea Description:</strong></p>
        <p>${esc(idea)}</p>
      `,
    });
    // Resend answers a refused email with `error` instead of throwing: log it (Workers Logs).
    if (!error) return redirect('/thank-you');
    console.error('Quote email not sent:', error);
  } catch (error) {
    console.error('Failed to send email:', error);
  }

  // Not sent: the form's script shows a toast and keeps what was typed. Without scripts, this text is the page.
  return new Response("We couldn't send your request. Please call 647-424-2321 or email tattoo@flamewise.ca.", {
    status: 502,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};