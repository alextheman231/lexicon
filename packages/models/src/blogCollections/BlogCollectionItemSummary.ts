import { az } from "@alextheman/utility";
import z from "zod";

export const blogCollectionItemSummarySchema = z.object({
  authorDisplayName: z.string().nullable(),
  authorId: z.uuid(),
  authorProfilePictureUrl: z.string().nullable(),
  authorUsername: z.string(),
  blogCollectionId: z.uuid(),
  blogId: z.uuid(),
  blogPublishedAt: z.coerce.date().nullable(),
  blogTitle: z.string(),
  blogUpdatedAt: z.coerce.date(),
  createdAt: z.coerce.date(),
  id: z.uuid(),
  itemNumber: z.int().positive(),
});
export type BlogCollectionItemSummary = z.infer<typeof blogCollectionItemSummarySchema>;
export function parseBlogCollectionItemSummary(input: unknown): BlogCollectionItemSummary {
  return az.with(blogCollectionItemSummarySchema).parse(input);
}
export function parseBlogCollectionItemSummaries(input: unknown): Array<BlogCollectionItemSummary> {
  return az.with(z.array(blogCollectionItemSummarySchema)).parse(input);
}
