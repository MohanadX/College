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
    ids: z
      .string()
      .trim()
      .optional()
      .transform((value) => {
        if (!value) return undefined;

        return Array.from(
          new Set(
            value
              .split(",")
              .map((id) => id.trim())
              .filter(Boolean),
          ),
        );
      })
      .refine((ids) => ids === undefined || ids.length <= 3, {
        message: "ids must include no more than 3 college IDs",
      }),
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
