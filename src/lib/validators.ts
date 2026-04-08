import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "nameRequired"),
  email: z.string().email("emailInvalid"),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.enum(["investment", "supplier", "recruitment", "other"], {
    message: "subjectRequired",
  }),
  message: z.string().min(10, "messageMin"),
  honeypot: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
