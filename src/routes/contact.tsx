import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Instagram, Facebook, Send } from 'lucide-react';
import { PageIntro } from '@/components/campaign/site';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { pageHead, socials } from '@/lib/campaign';
import { contactSchema } from '@/lib/contact';
import { sendFeedback } from '@/lib/contact.functions';
export const Route = createFileRoute('/contact')({ head: () => pageHead('Contact & Feedback', 'Share your perspective with Hon. Kelvin Migongo’s Bahati 2027 campaign. Private feedback form and the supplied Instagram and Facebook links.', '/contact'), component: Contact });
function Contact() {
 const send = useServerFn(sendFeedback);
 const mutation = useMutation({ mutationFn: send });
 const [errors, setErrors] = useState<Record<string, string>>({});
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (mutation.isPending) return;
  mutation.reset();
  const form = event.currentTarget;
  const values = new FormData(form);
  const parsed = contactSchema.safeParse({ name: values.get('name'), email: values.get('email'), message: values.get('message'), consent: values.get('consent') === 'on', trap: values.get('trap') ?? '' });
  if (!parsed.success) { const next: Record<string, string> = {}; for (const issue of parsed.error.issues) { const field = String(issue.path[0]); if (!next[field]) next[field] = issue.message; } setErrors(next); return; }
  setErrors({}); mutation.mutate({ data: parsed.data }, { onSuccess: result => { if (result.ok) form.reset(); } });
 }
 return <><PageIntro label="LET’S TALK" title="Your voice belongs" accent="in this conversation.">Share a question, a concern or an idea about Bahati. Thoughtful feedback starts with listening.</PageIntro><section className="section wrap contact-grid"><form className="contact-form" onSubmit={submit} noValidate><h2>Send your perspective.</h2><p className="form-note">All fields are required. Messages are stored privately in Lovable Cloud and an owner email is attempted. Your feedback is not automatically published. Please avoid sensitive personal information.</p>{[{name:'name',label:'Your name',type:'text',max:100,placeholder:'Full name',autoComplete:'name'},{name:'email',label:'Email address',type:'email',max:255,placeholder:'you@example.com',autoComplete:'email'}].map(field=><div className="field" key={field.name}><label htmlFor={field.name}>{field.label} <span aria-hidden="true">*</span></label><Input id={field.name} name={field.name} type={field.type} maxLength={field.max} placeholder={field.placeholder} autoComplete={field.autoComplete} required aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} />{errors[field.name] && <p className="field-error" id={`${field.name}-error`}>{errors[field.name]}</p>}</div>)}<div className="field"><label htmlFor="message">Your message <span aria-hidden="true">*</span></label><Textarea id="message" name="message" placeholder="What would you like to share about Bahati?" maxLength={3000} required aria-invalid={Boolean(errors['message'])} aria-describedby={errors['message'] ? 'message-error' : undefined} />{errors['message'] && <p id="message-error" className="field-error">{errors['message']}</p>}</div><div className="trap" aria-hidden="true"><label htmlFor="trap">Leave this field empty</label><input id="trap" name="trap" tabIndex={-1} autoComplete="off" /></div><label className="consent" htmlFor="consent"><input type="checkbox" name="consent" id="consent" required aria-invalid={Boolean(errors['consent'])} aria-describedby={errors['consent'] ? 'consent-error' : undefined} /><span>I agree that my name, email and message may be stored privately and shared with the project owner to handle this feedback. This is not consent to marketing or public publication.</span></label>{errors['consent'] && <p id="consent-error" className="field-error mb-5">{errors['consent']}</p>}<Button type="submit" size="lg" disabled={mutation.isPending}>{mutation.isPending ? 'Sending…' : 'Send message'}<Send size={15} /></Button><div aria-live="polite">{mutation.data?.ok && <p className="form-result" role="status">Your message has been saved privately. {mutation.data.notified ? 'The project owner has also been notified by email.' : 'Owner email delivery was not confirmed. Your message remains stored.'}</p>}{(mutation.isError || mutation.data?.ok === false) && <p className="form-result form-failure" role="alert">We could not confirm that your message was saved. Please try again, or use the social links alongside this form.</p>}{Object.keys(errors).length > 0 && <p className="sr-only" role="alert">Please review the highlighted fields before sending.</p>}</div></form><aside className="contact-aside"><h2>Stay connected.</h2><p>Find Kelvin on the supplied social channels.</p><div className="contact-social"><a href={socials.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} />Instagram<ArrowUpRight size={17} /></a><a href={socials.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={20} />Facebook<ArrowUpRight size={17} /></a></div><h3>Bahati Constituency</h3><p>Nakuru County, Kenya</p><p className="small-note mt-5">Phone, email and office address have not been supplied. No unverified contact details are displayed.</p></aside></section></>;
}
