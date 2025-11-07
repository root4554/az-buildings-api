import z from "zod";

export const createMaterialLocationSchema = z.object({
    locationId: z.string().min(1),
    materialId: z.string().min(1),
    quantity: z.number().min(1),
});

export const updateMaterialLocationSchema = z.object({
    locationId: z.string().min(1),
    materialId: z.string().min(1),
    quantity: z.number().min(1),
});