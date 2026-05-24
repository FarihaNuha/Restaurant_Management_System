import { z } from 'zod';

export const createReservationSchema = z.object({
  body: z.object({
    table: z.string().optional(),
    customer: z.object({
      name: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().email().optional(),
      notes: z.string().optional(),
    }),
    date: z.string().min(1),
    time: z.string().min(1),
    guestCount: z.number().min(1).max(50),
    occasion: z.string().optional(),
    specialRequests: z.string().optional(),
  }),
});

export const updateReservationSchema = z.object({
  body: z.object({
    table: z.string().optional(),
    customer: z
      .object({
        name: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        notes: z.string().optional(),
      })
      .optional(),
    date: z.string().optional(),
    time: z.string().optional(),
    guestCount: z.number().min(1).max(50).optional(),
    status: z.string().optional(),
    occasion: z.string().optional(),
    specialRequests: z.string().optional(),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
});
