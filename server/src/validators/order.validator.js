import { z } from 'zod';

const orderItemSchema = z.object({
  menuItem: z.string().min(1),
  quantity: z.number().min(1),
  modifiers: z
    .array(
      z.object({
        name: z.string(),
        optionName: z.string(),
        price: z.number(),
      })
    )
    .optional(),
  notes: z.string().optional(),
});

export const createOrderSchema = z.object({
  body: z.object({
    table: z.string().optional(),
    tableNumber: z.string().optional(),
    items: z.array(orderItemSchema).min(1),
    isTakeaway: z.boolean().optional(),
    isDineIn: z.boolean().optional(),
    guestCount: z.number().min(1).optional(),
    customer: z
      .object({
        name: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().optional(),
        note: z.string().optional(),
      })
      .optional(),
    notes: z.string().optional(),
  }),
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.string().min(1),
    itemId: z.string().optional(),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
});
