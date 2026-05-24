import { z } from 'zod';

export const createStaffSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
    position: z.string().min(1),
    department: z.string().optional(),
    role: z.enum(['chef', 'waiter', 'host', 'bartender', 'manager', 'cleaner', 'other']).optional(),
    hourlyRate: z.number().min(0).optional(),
    employmentType: z.enum(['full-time', 'part-time', 'contract', 'intern']).optional(),
  }),
});

export const updateStaffSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    position: z.string().optional(),
    department: z.string().optional(),
    role: z.enum(['chef', 'waiter', 'host', 'bartender', 'manager', 'cleaner', 'other']).optional(),
    hourlyRate: z.number().min(0).optional(),
    employmentType: z.enum(['full-time', 'part-time', 'contract', 'intern']).optional(),
    isActive: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
});
