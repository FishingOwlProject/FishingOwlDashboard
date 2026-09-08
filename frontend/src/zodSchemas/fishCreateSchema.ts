import z from 'zod';

export const fishCreateSchema = z.object({
  name: z.string().trim().min(2),

  minProtectionLength: z.number().gte(0),

  maxProtectionLength: z.number().gte(0),

  description: z.string().min(15),

  appearance: z.string().min(15),

  feedingPlaces: z.string().min(15),

  preferences: z.string().min(15),

  handling: z.string().min(15),

  isEndangered: z.boolean(),
})