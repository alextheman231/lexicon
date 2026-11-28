import { az } from "@alextheman/utility";
import z from "zod";

import { blogCollectionItemSummarySchema } from "src/blogCollections/BlogCollectionItemSummary";

export const blogCollectionItemsResponseSchema = z.object({
  count: z.int().nonnegative(),
  items: z.array(blogCollectionItemSummarySchema),
});
export type BlogCollectionItemsResponse = z.infer<typeof blogCollectionItemsResponseSchema>;
export function parseBlogCollectionItemsResponse(input: unknown): BlogCollectionItemsResponse {
  return az.with(blogCollectionItemsResponseSchema).parse(input);
}
