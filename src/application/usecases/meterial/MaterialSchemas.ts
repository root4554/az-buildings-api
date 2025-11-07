import z from "zod";

export const createMaterialSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    type: z.string().min(1),
    quantity: z.number().min(0),
});

export const updateMaterialSchema = createMaterialSchema.partial();