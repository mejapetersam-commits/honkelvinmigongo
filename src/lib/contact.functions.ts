import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact';
export const sendFeedback = createServerFn({ method: 'POST' })
 .inputValidator((input: unknown) => contactSchema.parse(input))
 .handler(async ({ data }) => {
  try {
   const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
   const id = crypto.randomUUID();
   const { error } = await supabaseAdmin.from('contact_submissions').insert({ id, name: data.name, email: data.email, message: data.message });
   if (error) return { ok: false, notified: false };
   if (data.trap) return { ok: true, notified: false };
   try {
    const { notifyOwner } = await import('@lovable.dev/email-js');
    const result = await notifyOwner({ subject: 'New Bahati campaign feedback', text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `campaign-contact-${id}` });
    console.log('owner notification', JSON.stringify(result));
    return { ok: true, notified: result.sent };
   } catch { return { ok: true, notified: false }; }
  } catch { return { ok: false, notified: false }; }
 });
