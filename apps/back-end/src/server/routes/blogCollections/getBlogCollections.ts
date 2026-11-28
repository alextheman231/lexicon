import type { Router } from "express";

import { pickProperties, secondsToMs } from "@alextheman/utility";
import { blogCollectionsFilterSchema, parseBlogCollectionsFilter } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import countBlogCollections from "src/services/blogCollections/countBlogCollections";
import loadBlogCollections from "src/services/blogCollections/loadBlogCollections";
import queryBlogCollectionIds from "src/services/blogCollections/queryBlogCollectionIds";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleQueryStringValidation from "src/utility/handlers/handleQueryStringValidation";
import handleRateLimit from "src/utility/handlers/handleRateLimit";

function getBlogCollections(blogCollections: Router) {
  blogCollections.get(
    "/",
    handleRateLimit({
      limit: 30,
      windowMs: secondsToMs(10),
    }),
    handleQueryStringValidation(blogCollectionsFilterSchema),
    handleEndpointMiddleware(async (request, response) => {
      const connection = getConnection();
      const filters = parseBlogCollectionsFilter(request.query);

      const blogCollectionIds = await queryBlogCollectionIds(connection, filters);
      const count = await countBlogCollections(connection, pickProperties(filters, "userId"));

      const blogCollections = await loadBlogCollections(connection, blogCollectionIds);
      response.status(200).send({ blogCollections, count });
    }),
  );
}

export default getBlogCollections;
