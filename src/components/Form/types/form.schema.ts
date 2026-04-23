import { z } from "zod";

export const formSchema = z.object({
  firstName: z.string().min(3, "First Name cannot be empty"),
  lastName: z.string().min(3, "Last Name cannot be empty"),
  email: z.string().email("Looks like this is not an email"),
  password: z.string().min(8, "Password cannot be empty"),
});

export type FormValues = z.infer<typeof formSchema>;
