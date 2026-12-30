import z from "zod";

export const userLoginSchema = z.object({
  email: z.email({ error: 'Nie jest to poprawy email' }),
  password: z.string().trim().min(1, {
    error: 'Hasło musi mieć conajmniej 1 znak'
  })
})

export type UserLogin = z.infer<typeof userLoginSchema>