import { z } from 'zod';

export const createMenuItemSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(200),
    description: z.string().max(1000).optional(),
    price: z.number().min(0),
    category: z.string().min(1),
    subCategory: z.string().optional(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    preparationTime: z.number().min(0).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const updateMenuItemSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(200).optional(),
    description: z.string().max(1000).optional(),
    price: z.number().min(0).optional(),
    category: z.string().optional(),
    subCategory: z.string().optional(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    preparationTime: z.number().min(0).optional(),
    tags: z.array(z.string()).optional(),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
});
