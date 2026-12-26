import type { BlogView } from "@lexicon/models";

import { DropdownMenuItem } from "@alextheman/components/DropdownMenu";
import { useSnackbarContext } from "@alextheman/components/snackbar";

import createItemQueryBoundary from "src/groups/QueryBoundary/creators/createItemQueryBoundary";
import useRemoveBlogCollectionItemMutation from "src/resources/BlogCollections/queries/useRemoveBlogCollectionItemMutation";
import BlogDropdown from "src/resources/Blogs/components/BlogDropdown";
import useBlogQuery from "src/resources/Blogs/queries/useBlogQuery";
import formatError from "src/utility/errors/formatError";

interface BlogCollectionsDropdownProps {
  blogId: string;
  blogCollectionId: string;
  blogCollectionItemId: string;
}

const QueryBoundary = createItemQueryBoundary<BlogView>();

function BlogCollectionItemsDropdown({
  blogId,
  blogCollectionId,
  blogCollectionItemId,
}: BlogCollectionsDropdownProps) {
  const { data: blog, isPending, error } = useBlogQuery(blogId);
  const { mutateAsync: removeItem } = useRemoveBlogCollectionItemMutation(
    blogCollectionId,
    blogCollectionItemId,
  );
  const { addSnackbar } = useSnackbarContext();

  async function handleItemRemoval() {
    try {
      await removeItem();
      addSnackbar("Blog removed from collection.", { severity: "success" });
    } catch (error) {
      addSnackbar(formatError(error), { severity: "error" });
    }
  }

  return (
    <QueryBoundary.Context data={blog} isLoading={isPending} error={error}>
      <QueryBoundary.Error />
      <QueryBoundary.Data>
        {(blog) => {
          return (
            <BlogDropdown
              blog={blog}
              extraItems={{
                insertLocation: "bottom",
                items: <DropdownMenuItem onClick={handleItemRemoval}>Remove item</DropdownMenuItem>,
              }}
            />
          );
        }}
      </QueryBoundary.Data>
    </QueryBoundary.Context>
  );
}

export default BlogCollectionItemsDropdown;
