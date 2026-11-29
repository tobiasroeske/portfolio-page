import { z } from "zod";

const text = z.string().trim().min(1);

export const contentSchema = z.object({
  name: text,
  role: text,
  meta: z.object({ title: text, description: text }),
});

export type Content = z.infer<typeof contentSchema>;
