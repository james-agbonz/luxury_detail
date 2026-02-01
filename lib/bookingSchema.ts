import { z } from 'zod';

export const bookingSchema = z.object({
  service: z.enum(['homeCleaning', 'officeCleaning', 'carDetailing', 'tireChange'], {
    message: 'Please select a service',
  }),
  description: z.string().min(10, 'Please provide more details (minimum 10 characters)'),
  preferredDate: z.string().optional(),
  location: z.string().min(3, 'Please provide a location'),
  name: z.string().min(2, 'Please provide your name'),
  email: z.string().email('Please provide a valid email address'),
  phone: z.string().min(10, 'Please provide a valid phone number'),
  preferredContact: z.enum(['email', 'phone'], {
    message: 'Please select a preferred contact method',
  }),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
