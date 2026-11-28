import { az } from "@alextheman/utility";
import z from "zod";

import { createBlogCollectionItemDataSchema } from "src/blogCollections/CreateBlogCollectionItemData";

export const createBlogCollectionDataSchema = z.object({
  description: z.string().nullable(),
  items: z.array(createBlogCollectionItemDataSchema).nullable().optional(),
  name: z.string(),
});

export type CreateBlogCollectionData = z.infer<typeof createBlogCollectionDataSchema>;
export function parseCreateBlogCollectionData(input: unknown): CreateBlogCollectionData {
  return az.with(createBlogCollectionDataSchema).parse(input);
}
