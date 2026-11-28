import type { BlogCollectionItemsFilter } from "@lexicon/models";
import type { Router } from "express";

import { secondsToMs, UUID_REGEX_PATTERN } from "@alextheman/utility";
import { blogCollectionItemsFilterSchema, parseBlogCollectionItemsFilter } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import selectBlogCollection from "src/models/blogCollections/selectBlogCollection";
import countBlogCollectionItems from "src/services/blogCollections/countBlogCollectionItems";
import loadBlogCollectionItemSummaries from "src/services/blogCollections/loadBlogCollectionItemSummaries";
import queryBlogCollectionItemIds from "src/services/blogCollections/queryBlogCollectionItemIds";
import ResourceNotFoundError from "src/utility/errors/ResourceNotFoundError";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleQueryStringValidation from "src/utility/handlers/handleQueryStringValidation";
import handleRateLimit from "src/utility/handlers/handleRateLimit";

function getBlogCollectionItemsByBlogCollectionId(blogCollections: Router) {
  return blogCollections.get(
    RegExp(`^/(?<blogCollectionId>${UUID_REGEX_PATTERN})/items$`),
    handleRateLimit({
      limit: 30,
      windowMs: secondsToMs(10),
    }),
    handleQueryStringValidation(blogCollectionItemsFilterSchema),
    handleEndpointMiddleware<{ blogCollectionId: string }>(async (request, response) => {
      const connection = getConnection();
      const { blogCollectionId } = request.params;

      const blogCollection = await selectBlogCollection(connection, blogCollectionId);

      if (blogCollection === null) {
        throw new ResourceNotFoundError({
          resourceType: "blog-collection",
          resourceId: blogCollectionId,
        });
      }

      const parsedFilters = parseBlogCollectionItemsFilter(request.query);

      const filters: BlogCollectionItemsFilter = {
        sortColumn: "itemNumber",
        sortDirection: "desc",
        ...parsedFilters,
      };

      const itemIds = await queryBlogCollectionItemIds(connection, blogCollectionId, filters);
      const count = await countBlogCollectionItems(connection, blogCollectionId);

      const items = await loadBlogCollectionItemSummaries(connection, itemIds);

      response.status(200).send({ items, count });
    }),
  );
}

export default getBlogCollectionItemsByBlogCollectionId;
