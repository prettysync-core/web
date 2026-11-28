import { z } from "zod";

/** Shared by the contact form (client) and the contact API route (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your name." })
    .max(100, { error: "Please keep your name under 100 characters." }),
  company: z
    .string()
    .trim()
    .max(120, { error: "Please keep the company name under 120 characters." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Please enter your email address." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  message: z
    .string()
    .trim()
    .min(20, { error: "Please tell us a little more, at least 20 characters." })
    .max(2000, { error: "Please keep your message under 2000 characters." }),
  /** Honeypot. Hidden from people, so anything in it is from a bot. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
