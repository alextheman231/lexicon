import type { BlogView } from "@lexicon/models";
import type { DialogProps } from "@mui/material/Dialog";

import { createObjectQueryBoundary } from "@alextheman/components/QueryBoundary";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import useBlogQuery from "src/resources/Blogs/queries/useBlogQuery";

interface ArchiveBlogDialog extends Omit<DialogProps, "onClose" | "onSubmit"> {
  onClose: () => void | Promise<void>;
  onSubmit: () => void | Promise<void>;
  blogId: string;
  disabled?: boolean;
}

const QueryBoundaryBlog = createObjectQueryBoundary<BlogView>();

function ArchiveBlogDialog({
  open,
  onClose,
  onSubmit,
  blogId,
  disabled,
  ...props
}: ArchiveBlogDialog) {
  const { data, isPending, error } = useBlogQuery(blogId);

  return (
    <QueryBoundaryBlog.Context data={data} isLoading={isPending} error={error}>
      <Dialog open={open} onClose={onClose} {...props}>
        <DialogTitle>
          <QueryBoundaryBlog.Error />
          <QueryBoundaryBlog.Data>
            {(blog) => {
              return `Archive ${blog.title}`;
            }}
          </QueryBoundaryBlog.Data>
        </DialogTitle>
        <DialogContent>
          <QueryBoundaryBlog.Data>
            {(blog) => {
              return (
                <Stack spacing={2}>
                  <Typography>Are you sure you want to archive "{blog.title}"?</Typography>
                  <Typography>
                    It will be archived for 30 days, after which it will be properly deleted.
                  </Typography>
                </Stack>
              );
            }}
          </QueryBoundaryBlog.Data>
        </DialogContent>
        <Divider />
        <DialogActions>
          <Button onClick={onClose} disabled={disabled}>
            No
          </Button>
          <Button onClick={onSubmit} variant="contained" disabled={disabled}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    </QueryBoundaryBlog.Context>
  );
}

export default ArchiveBlogDialog;
