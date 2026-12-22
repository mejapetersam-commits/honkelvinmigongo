import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact';
const valid = { name: 'Test resident', email: 'resident@example.com', message: 'A question about Bahati.', consent: true, trap: '' };
describe('Private feedback validation', () => {
 it('accepts a valid message and trims its fields', () => { const parsed = contactSchema.parse({ ...valid, name: '  Test resident  ' }); expect(parsed.name).toBe('Test resident'); });
 it('requires a nonempty name', () => { expect(contactSchema.safeParse({ ...valid, name: '  ' }).success).toBe(false); });
 it('rejects invalid email and email header injection', () => { expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false); expect(contactSchema.safeParse({ ...valid, email: 'person@example.com\r\nBcc:another@example.com' }).success).toBe(false); });
 it('enforces message length', () => { expect(contactSchema.safeParse({ ...valid, message: 'short' }).success).toBe(false); expect(contactSchema.safeParse({ ...valid, message: 'a'.repeat(3001) }).success).toBe(false); });
 it('requires explicit consent', () => { expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false); });
 it('limits name and email length', () => { expect(contactSchema.safeParse({ ...valid, name: 'a'.repeat(101) }).success).toBe(false); expect(contactSchema.safeParse({ ...valid, email: `${'a'.repeat(250)}@example.com` }).success).toBe(false); });
});
