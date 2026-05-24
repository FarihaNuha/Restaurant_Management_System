import { z } from 'zod';

export const createInventorySchema = z.object({
  body: z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    quantity: z.number().min(0),
    unit: z.string().optional(),
    minQuantity: z.number().min(0).optional(),
    reorderPoint: z.number().min(0).optional(),
    unitCost: z.number().min(0).optional(),
    supplier: z
      .object({
        name: z.string().optional(),
        contact: z.string().optional(),
        email: z.string().optional(),
      })
      .optional(),
    sku: z.string().optional(),
    location: z.string().optional(),
    expiryDate: z.string().optional(),
  }),
});

export const updateInventorySchema = z.object({
  body: z.object({
    name: z.string().optional(),
    category: z.string().optional(),
    quantity: z.number().min(0).optional(),
    unit: z.string().optional(),
    minQuantity: z.number().min(0).optional(),
    reorderPoint: z.number().min(0).optional(),
    unitCost: z.number().min(0).optional(),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
});
