import { z } from "zod";

const emptyStringToUndefined = (value: unknown) =>
  value === "" ? undefined : value;

export const CollegeQuerySchema = z
  .object({
    q: z.string().trim().optional(),
    location: z.string().trim().optional(),
    type: z.enum(["public", "private"]).optional(),
    minFees: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(0).optional(),
    ),
    maxFees: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(0).optional(),
    ),
    minRating: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().min(0).max(5).optional(),
    ),
    page: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).default(1),
    ),
    limit: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).max(50).default(12),
    ),
    sort: z
      .enum(["rating", "fees-low", "fees-high", "newest"])
      .default("rating"),
    featured: z
      .enum(["true", "false"])
      .optional()
      .transform((value) => value === "true"),
  })
  .refine(
    (value) =>
      value.minFees === undefined ||
      value.maxFees === undefined ||
      value.minFees <= value.maxFees,
    {
      message: "minFees must be less than or equal to maxFees",
      path: ["minFees"],
    },
  );

export type CollegeQuery = z.infer<typeof CollegeQuerySchema>;
