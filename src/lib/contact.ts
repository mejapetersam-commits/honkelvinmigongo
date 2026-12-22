import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100, 'Please use 100 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.').max(255, 'Please use a shorter email address.').refine(value => !/[\r\n]/.test(value), 'Please enter a valid email address.'),
  message: z.string().trim().min(10, 'Please write at least 10 characters.').max(3000, 'Please use 3,000 characters or fewer.'),
  consent: z.literal(true, { error: 'Please agree before sending your message.' }),
  trap: z.string().max(200).default(''),
});
